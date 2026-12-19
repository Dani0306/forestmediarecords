import { eventEnd, events } from "@/data/events";
import { scorePoll } from "@/lib/scorePoll";

/**
 * An event's thank-you poll: "how was it?", a score from 1 to 10; first used for FMR Club (team,
 * 2026-12-18). Open from the event's end until its `thanksUntil` (data/events.ts), by the server
 * clock. Rules and environment variables: lib/scorePoll.ts.
 */
export const { GET, POST } = scorePoll("event", (id) => {
  const e = events.find((x) => x.id === id);
  if (!e?.thanksUntil) return false;
  const now = Date.now();
  return now >= eventEnd(e) && now < new Date(e.thanksUntil).getTime();
});
