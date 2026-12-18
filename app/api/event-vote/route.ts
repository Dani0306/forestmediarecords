import { createHash, randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { eventEnd, events } from "@/data/events";

/**
 * An event's thank-you poll: "how was it?", a score from 1 to 10 ("No me llegó" 1–3, "Buena" 4–7,
 * "Palo" 8–10), one vote per browser per event. Same model and rules as the song poll
 * (app/api/joya-vote/route.ts); first used for FMR Club (team, 2026-12-18).
 *
 * Environment (Vercel → Settings → Environment Variables), the same store as the other routes:
 *   KV_REST_API_URL, KV_REST_API_TOKEN   (UPSTASH_REDIS_REST_URL / _TOKEN also work)
 * Without them GET answers { configured: false } (the poll isn't shown) and POST answers 503.
 *
 * - Open from the event's end until its `thanksUntil` (data/events.ts), by the server clock.
 * - One vote per browser: the `fmr_voter` cookie (shared with the other polls) and `SET NX` on
 *   `event:v1:<event>:voter:<id>`.
 * - A backstop for scripts: at most VOTES_PER_NETWORK new votes per network per event, counted
 *   under a SHA-256 of the address plus the event (the raw address is never stored).
 * - The honeypot field `website` must be empty. Results go only to visitors who have voted.
 */
const STORE_URL = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

const COOKIE = "fmr_voter";
const ID = /^[0-9a-f-]{36}$/;
/** A whole score from 1 to 10, or null. */
const scoreOf = (v: unknown) => {
  const n = typeof v === "string" ? Number(v) : v;
  return typeof n === "number" && Number.isInteger(n) && n >= 1 && n <= 10 ? n : null;
};
const VOTES_PER_NETWORK = 30;
const DAY = 24 * 3600;
const VOTER_TTL = 60 * DAY;
const NETWORK_TTL = 8 * DAY;
const MAX_BODY = 512;
const headers = { "Cache-Control": "no-store" };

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

/** HGETALL answers a flat [field, value, …] list; turn it into ten counts (index 0 = score 1). */
function tallyOf(flat: unknown) {
  const tally = Array.from({ length: 10 }, () => 0);
  if (Array.isArray(flat)) {
    for (let i = 0; i + 1 < flat.length; i += 2) {
      const score = scoreOf(flat[i]);
      if (score) tally[score - 1] = Math.max(0, Number(flat[i + 1]) || 0);
    }
  }
  return { tally, total: tally.reduce((a, b) => a + b, 0) };
}

const keys = (event: string, voter?: string) => ({
  voter: `event:v1:${event}:voter:${voter}`,
  tally: `event:v1:${event}:tally`,
});

/** The poll is open between the event's end and its `thanksUntil`. */
const isOpen = (id: string | null) => {
  const e = events.find((x) => x.id === id);
  if (!e?.thanksUntil) return false;
  const now = Date.now();
  return now >= eventEnd(e) && now < new Date(e.thanksUntil).getTime();
};

export async function GET(request: Request) {
  if (!STORE_URL || !TOKEN) return json({ configured: false });
  const event = new URL(request.url).searchParams.get("event");
  if (!isOpen(event)) return json({ configured: true, open: false });

  // no voter cookie: nothing to look up (and no store command spent)
  const id = (await cookies()).get(COOKIE)?.value;
  if (!id || !ID.test(id)) return json({ configured: true, open: true, voted: null });

  try {
    const k = keys(event!, id);
    const [voted, flat] = await pipeline([
      ["GET", k.voter],
      ["HGETALL", k.tally],
    ]);
    const score = scoreOf(voted);
    if (!score) return json({ configured: true, open: true, voted: null });
    return json({ configured: true, open: true, voted: score, ...tallyOf(flat) });
  } catch (err) {
    console.error("[event-vote] reading the poll failed", err instanceof Error ? err.message : err);
    return json({ configured: true, open: true, voted: null });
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

  const event = typeof body.event === "string" ? body.event : null;
  const score = scoreOf(body.choice);
  if (!isOpen(event) || !score) return json({ ok: false }, 400);

  const jar = await cookies();
  const existing = jar.get(COOKIE)?.value;
  const id = existing && ID.test(existing) ? existing : randomUUID();
  if (id !== existing) {
    jar.set(COOKIE, id, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 365 * DAY, path: "/" });
  }

  const k = keys(event!, id);
  const address = (request.headers.get("x-forwarded-for")?.split(",")[0] ?? request.headers.get("x-real-ip") ?? "").trim();
  const network = `event:${event}:net:${createHash("sha256").update(`${address}|${event}`).digest("hex").slice(0, 32)}`;

  try {
    // 1. this browser already voted: no new vote, just the results
    const [previous, flatBefore] = await pipeline([
      ["GET", k.voter],
      ["HGETALL", k.tally],
    ]);
    if (scoreOf(previous)) {
      return json({ ok: false, already: true, voted: scoreOf(previous), ...tallyOf(flatBefore) }, 409);
    }

    // 2. the per-network backstop against scripts
    const [count] = await pipeline([
      ["INCR", network],
      ["EXPIRE", network, NETWORK_TTL],
    ]);
    if (Number(count) > VOTES_PER_NETWORK) return json({ ok: false, limit: true }, 429);

    // 3. take the vote only if this browser hasn't (SET NX also settles two taps racing), then count it
    const [set] = await pipeline([["SET", k.voter, score, "NX", "EX", VOTER_TTL]]);
    if (set !== "OK") {
      const [voted, flat] = await pipeline([
        ["GET", k.voter],
        ["HGETALL", k.tally],
      ]);
      return json({ ok: false, already: true, voted: scoreOf(voted), ...tallyOf(flat) }, 409);
    }
    const [, flat] = await pipeline([
      ["HINCRBY", k.tally, score, 1],
      ["HGETALL", k.tally],
    ]);
    return json({ ok: true, voted: score, ...tallyOf(flat) });
  } catch (err) {
    console.error("[event-vote] saving a vote failed", err instanceof Error ? err.message : err);
    return json({ ok: false }, 503);
  }
}
