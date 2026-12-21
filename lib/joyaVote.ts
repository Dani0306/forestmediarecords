/**
 * Client side of the 1-to-10 polls: the song of the week (app/api/joya-vote/route.ts) and an
 * event's thank-you poll (app/api/event-vote/route.ts) and the hero song's (app/api/release-vote/route.ts),
 * picked by `api`. Never throws: every call
 * resolves to a plain result the component can show. Whether this browser already voted comes
 * from the server (its httpOnly cookie), which is also what enforces one vote.
 */
/** A score from 1 to 10. */
export type Choice = number;
/** Ten counts: index 0 is score 1. */
export type Tally = number[];

/** The three bands the scores fall in: "No me llega" 1–3, "Buena" 4–7, "Palo" 8–10. */
export const BANDS = [
  { id: "low", from: 1, to: 3 },
  { id: "mid", from: 4, to: 7 },
  { id: "high", from: 8, to: 10 },
] as const;
export type BandId = (typeof BANDS)[number]["id"];
export const bandOf = (score: number): BandId => (score <= 3 ? "low" : score <= 7 ? "mid" : "high");

export type PollState = {
  configured: boolean;
  open: boolean;
  voted: Choice | null;
  tally?: Tally;
  total?: number;
};

export type VoteResult =
  | { status: "ok" | "already"; voted: Choice; tally: Tally; total: number }
  | { status: "limit" | "error" };

/** Where a poll lives: its route and the name of the field that says which poll (week, event or release). */
export type PollApi = { url: string; field: "week" | "event" | "release" | "rsvp" };
export const JOYA_API: PollApi = { url: "/api/joya-vote", field: "week" };
export const EVENT_API: PollApi = { url: "/api/event-vote", field: "event" };
export const RELEASE_API: PollApi = { url: "/api/release-vote", field: "release" };
/** An event's RSVP: answer 1 = "I'll be there", 2 = "not this time" (the tally holds two counts). */
export const RSVP_API: PollApi = { url: "/api/event-rsvp", field: "rsvp" };

export async function loadPoll(week: string, api: PollApi = JOYA_API): Promise<PollState | null> {
  try {
    const res = await fetch(`${api.url}?${api.field}=${encodeURIComponent(week)}`, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as PollState;
  } catch {
    return null;
  }
}

export async function sendVote(week: string, choice: Choice, website = "", api: PollApi = JOYA_API): Promise<VoteResult> {
  try {
    const res = await fetch(api.url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [api.field]: week, choice, website }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      voted?: Choice;
      tally?: Tally;
      total?: number;
      limit?: boolean;
    };
    if (res.status === 429 || data.limit) return { status: "limit" };
    if ((res.ok || res.status === 409) && data.voted && data.tally) {
      return { status: res.ok ? "ok" : "already", voted: data.voted, tally: data.tally, total: data.total ?? 0 };
    }
    return { status: "error" };
  } catch {
    return { status: "error" };
  }
}
