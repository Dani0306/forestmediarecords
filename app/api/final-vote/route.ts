import { createHash, randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { events } from "@/data/events";
import { tiraderas } from "@/data/tiraderas";

/**
 * The Tiraderas grand-final poll: "who wins?", two options (the two finalists), one vote per
 * browser (prompts/012-final-poll.md). Same rules as the song poll (app/api/joya-vote/route.ts).
 *
 * Environment (Vercel → Settings → Environment Variables), the same store as the other routes:
 *   KV_REST_API_URL, KV_REST_API_TOKEN   (UPSTASH_REDIS_REST_URL / _TOKEN also work)
 * Without them GET answers { configured: false } (the poll isn't shown) and POST answers 503.
 *
 * - It's a prediction: voting is open only until the final's start time (server clock). After
 *   that nobody can vote and the results are open to everyone.
 * - One vote per browser: the `fmr_voter` cookie (set on the first vote, shared with the song poll)
 *   and `SET NX` on `final:<event>:voter:<id>`.
 * - A backstop for scripts: at most VOTES_PER_NETWORK new votes per network (SHA-256 of the
 *   address plus the event; the raw address is never stored).
 * - The honeypot field `website` must be empty. Before voting (and while it's open) no results
 *   are sent, so they don't sway anyone.
 */
const STORE_URL = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

const COOKIE = "fmr_voter";
const ID = /^[0-9a-f-]{36}$/;
const VOTES_PER_NETWORK = 60;
const DAY = 24 * 3600;
const VOTER_TTL = 60 * DAY;
const NETWORK_TTL = 8 * DAY;
const MAX_BODY = 512;
const headers = { "Cache-Control": "no-store" };

const EVENT_ID = tiraderas.grandFinal.eventId;
/** The two options: each finalist's name in lower case ("soyjosema", "coptero"). */
const OPTIONS = tiraderas.grandFinal.players.map((n) => n.toLowerCase());
const optionOf = (v: unknown) => (typeof v === "string" && OPTIONS.includes(v) ? v : null);
const startOf = () => new Date(events.find((e) => e.id === EVENT_ID)?.start ?? 0).getTime();
const isOpen = () => Date.now() < startOf();

const json = (body: unknown, status = 200) => Response.json(body, { status, headers });

type Reply = { result?: unknown; error?: string };

/** Several commands in one request (not atomic; each one's result in order). */
async function pipeline(commands: (string | number)[][]): Promise<unknown[]> {
  const res = await fetch(`${STORE_URL}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`store ${res.status}`);
  const replies = (await res.json()) as Reply[];
  return replies.map((r) => {
    if (r.error) throw new Error(r.error);
    return r.result;
  });
}

/** HGETALL answers a flat [field, value, …] list; turn it into a count per option. */
function tallyOf(flat: unknown) {
  const tally: Record<string, number> = Object.fromEntries(OPTIONS.map((o) => [o, 0]));
  if (Array.isArray(flat)) {
    for (let i = 0; i + 1 < flat.length; i += 2) {
      const option = optionOf(flat[i]);
      if (option) tally[option] = Math.max(0, Number(flat[i + 1]) || 0);
    }
  }
  return { tally, total: Object.values(tally).reduce((a, b) => a + b, 0) };
}

const keys = (voter?: string) => ({
  voter: `final:${EVENT_ID}:voter:${voter}`,
  tally: `final:${EVENT_ID}:tally`,
});

export async function GET(request: Request) {
  if (!STORE_URL || !TOKEN) return json({ configured: false });
  if (new URL(request.url).searchParams.get("event") !== EVENT_ID) return json({ configured: true, open: false });

  const id = (await cookies()).get(COOKIE)?.value;
  const validId = id && ID.test(id) ? id : null;
  const open = isOpen();
  // open and no cookie: nothing to look up (and no store command spent)
  if (open && !validId) return json({ configured: true, open: true, voted: null });

  try {
    const k = keys(validId ?? "none");
    const [voted, flat] = await pipeline([
      ["GET", k.voter],
      ["HGETALL", k.tally],
    ]);
    const choice = optionOf(voted);
    if (open && !choice) return json({ configured: true, open: true, voted: null });
    // voted, or voting has closed: the results are open
    return json({ configured: true, open, voted: choice, ...tallyOf(flat) });
  } catch (err) {
    console.error("[final-vote] reading the poll failed", err instanceof Error ? err.message : err);
    return json({ configured: true, open, voted: null });
  }
}

export async function POST(request: Request) {
  if (!STORE_URL || !TOKEN) return json({ ok: false }, 503);

  const raw = await request.text();
  if (raw.length > MAX_BODY) return json({ ok: false }, 413);
  let body: { event?: unknown; choice?: unknown; website?: unknown };
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false }, 400);
  }
  // a bot that filled the hidden field: pretend it worked, count nothing
  if (typeof body.website === "string" && body.website.trim()) return json({ ok: true });

  const choice = optionOf(body.choice);
  if (body.event !== EVENT_ID || !choice) return json({ ok: false }, 400);
  if (!isOpen()) return json({ ok: false, closed: true }, 403);

  const jar = await cookies();
  const existing = jar.get(COOKIE)?.value;
  const id = existing && ID.test(existing) ? existing : randomUUID();
  if (id !== existing) {
    jar.set(COOKIE, id, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 365 * DAY, path: "/" });
  }

  const k = keys(id);
  const address = (request.headers.get("x-forwarded-for")?.split(",")[0] ?? request.headers.get("x-real-ip") ?? "").trim();
  const network = `final:${EVENT_ID}:net:${createHash("sha256").update(`${address}|${EVENT_ID}`).digest("hex").slice(0, 32)}`;

  try {
    // 1. this browser already voted: no new vote, just the results
    const [previous, flatBefore] = await pipeline([
      ["GET", k.voter],
      ["HGETALL", k.tally],
    ]);
    if (optionOf(previous)) {
      return json({ ok: false, already: true, voted: optionOf(previous), ...tallyOf(flatBefore) }, 409);
    }

    // 2. the per-network backstop against scripts
    const [count] = await pipeline([
      ["INCR", network],
      ["EXPIRE", network, NETWORK_TTL],
    ]);
    if (Number(count) > VOTES_PER_NETWORK) return json({ ok: false, limit: true }, 429);

    // 3. take the vote only if this browser hasn't (SET NX also settles two taps racing), then count it
    const [set] = await pipeline([["SET", k.voter, choice, "NX", "EX", VOTER_TTL]]);
    if (set !== "OK") {
      const [voted, flat] = await pipeline([
        ["GET", k.voter],
        ["HGETALL", k.tally],
      ]);
      return json({ ok: false, already: true, voted: optionOf(voted), ...tallyOf(flat) }, 409);
    }
    const [, flat] = await pipeline([
      ["HINCRBY", k.tally, choice, 1],
      ["HGETALL", k.tally],
    ]);
    return json({ ok: true, voted: choice, ...tallyOf(flat) });
  } catch (err) {
    console.error("[final-vote] saving a vote failed", err instanceof Error ? err.message : err);
    return json({ ok: false }, 503);
  }
}
