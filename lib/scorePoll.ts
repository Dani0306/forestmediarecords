import { createHash, randomUUID } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Server side of a poll where each browser picks one of `choices` numbered answers (1 to 10 by
 * default), one vote per browser per poll. Used by app/api/event-vote/route.ts (an event's thank-you
 * poll), app/api/release-vote/route.ts (the hero's song) and app/api/event-rsvp/route.ts (2: "I'll be
 * there" / "not this time"); the song of the week keeps its own route.
 *
 * Environment (Vercel → Settings → Environment Variables), the same store as the other routes:
 *   KV_REST_API_URL, KV_REST_API_TOKEN   (UPSTASH_REDIS_REST_URL / _TOKEN also work)
 * Without them GET answers { configured: false } (the poll isn't shown) and POST answers 503.
 *
 * - `name` is the request field, the key prefix and the log tag: `<name>:v1:<id>:voter|tally`.
 * - One vote per browser: the `fmr_voter` cookie (shared by every poll) and `SET NX`.
 * - A backstop for scripts: at most VOTES_PER_NETWORK new votes per network per poll, counted
 *   under a SHA-256 of the address plus the poll (the raw address is never stored).
 * - The honeypot field `website` must be empty. Results go only to visitors who have voted.
 */
const STORE_URL = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

const COOKIE = "fmr_voter";
const ID = /^[0-9a-f-]{36}$/;
/** A whole answer from 1 to `max`, or null. */
const scoreOf = (v: unknown, max = 10) => {
  const n = typeof v === "string" ? Number(v) : v;
  return typeof n === "number" && Number.isInteger(n) && n >= 1 && n <= max ? n : null;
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
function tallyOf(flat: unknown, max = 10) {
  const tally = Array.from({ length: max }, () => 0);
  if (Array.isArray(flat)) {
    for (let i = 0; i + 1 < flat.length; i += 2) {
      const score = scoreOf(flat[i], max);
      if (score) tally[score - 1] = Math.max(0, Number(flat[i + 1]) || 0);
    }
  }
  return { tally, total: tally.reduce((a, b) => a + b, 0) };
}

export function scorePoll(name: "event" | "release" | "rsvp", isOpen: (id: string | null) => boolean, choices = 10) {
  const answer = (v: unknown) => scoreOf(v, choices);
  const totals = (flat: unknown) => tallyOf(flat, choices);
  const keys = (poll: string, voter?: string) => ({
    voter: `${name}:v1:${poll}:voter:${voter}`,
    tally: `${name}:v1:${poll}:tally`,
  });

  async function GET(request: Request) {
    if (!STORE_URL || !TOKEN) return json({ configured: false });
    const poll = new URL(request.url).searchParams.get(name);
    if (!isOpen(poll)) return json({ configured: true, open: false });

    // no voter cookie: nothing to look up (and no store command spent)
    const id = (await cookies()).get(COOKIE)?.value;
    if (!id || !ID.test(id)) return json({ configured: true, open: true, voted: null });

    try {
      const k = keys(poll!, id);
      const [voted, flat] = await pipeline([
        ["GET", k.voter],
        ["HGETALL", k.tally],
      ]);
      const score = answer(voted);
      if (!score) return json({ configured: true, open: true, voted: null });
      return json({ configured: true, open: true, voted: score, ...totals(flat) });
    } catch (err) {
      console.error(`[${name}-vote] reading the poll failed`, err instanceof Error ? err.message : err);
      return json({ configured: true, open: true, voted: null });
    }
  }

  async function POST(request: Request) {
    if (!STORE_URL || !TOKEN) return json({ ok: false }, 503);

    const raw = await request.text();
    if (raw.length > MAX_BODY) return json({ ok: false }, 413);
    let body: Record<string, unknown>;
    try {
      body = JSON.parse(raw);
    } catch {
      return json({ ok: false }, 400);
    }
    // a bot that filled the hidden field: pretend it worked, count nothing
    if (typeof body.website === "string" && body.website.trim()) return json({ ok: true });

    const poll = typeof body[name] === "string" ? (body[name] as string) : null;
    const score = answer(body.choice);
    if (!isOpen(poll) || !score) return json({ ok: false }, 400);

    const jar = await cookies();
    const existing = jar.get(COOKIE)?.value;
    const id = existing && ID.test(existing) ? existing : randomUUID();
    if (id !== existing) {
      jar.set(COOKIE, id, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 365 * DAY, path: "/" });
    }

    const k = keys(poll!, id);
    const address = (request.headers.get("x-forwarded-for")?.split(",")[0] ?? request.headers.get("x-real-ip") ?? "").trim();
    const network = `${name}:${poll}:net:${createHash("sha256").update(`${address}|${poll}`).digest("hex").slice(0, 32)}`;

    try {
      // 1. this browser already voted: no new vote, just the results
      const [previous, flatBefore] = await pipeline([
        ["GET", k.voter],
        ["HGETALL", k.tally],
      ]);
      if (answer(previous)) {
        return json({ ok: false, already: true, voted: answer(previous), ...totals(flatBefore) }, 409);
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
        return json({ ok: false, already: true, voted: answer(voted), ...totals(flat) }, 409);
      }
      const [, flat] = await pipeline([
        ["HINCRBY", k.tally, score, 1],
        ["HGETALL", k.tally],
      ]);
      return json({ ok: true, voted: score, ...totals(flat) });
    } catch (err) {
      console.error(`[${name}-vote] saving a vote failed`, err instanceof Error ? err.message : err);
      return json({ ok: false }, 503);
    }
  }

  return { GET, POST };
}
