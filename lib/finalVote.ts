/**
 * Client side of the grand-final poll (app/api/final-vote/route.ts). Never throws: every call
 * resolves to a plain result the component can show. Whether this browser already voted comes
 * from the server (its httpOnly cookie), which also enforces one vote and the closing time.
 */
/** Votes per option, keyed by the option's id (the finalist's name in lower case). */
export type FinalTally = Record<string, number>;

export type FinalPollState = {
  configured: boolean;
  /** Voting is open (the final hasn't started). */
  open: boolean;
  voted: string | null;
  tally?: FinalTally;
  total?: number;
};

export type FinalVoteResult =
  | { status: "ok" | "already"; voted: string; tally: FinalTally; total: number }
  | { status: "closed" | "limit" | "error" };

export async function loadFinalPoll(event: string): Promise<FinalPollState | null> {
  try {
    const res = await fetch(`/api/final-vote?event=${encodeURIComponent(event)}`, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as FinalPollState;
  } catch {
    return null;
  }
}

export async function sendFinalVote(event: string, choice: string, website = ""): Promise<FinalVoteResult> {
  try {
    const res = await fetch("/api/final-vote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event, choice, website }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      voted?: string;
      tally?: FinalTally;
      total?: number;
      limit?: boolean;
      closed?: boolean;
    };
    if (res.status === 429 || data.limit) return { status: "limit" };
    if (res.status === 403 || data.closed) return { status: "closed" };
    if ((res.ok || res.status === 409) && data.voted && data.tally) {
      return { status: res.ok ? "ok" : "already", voted: data.voted, tally: data.tally, total: data.total ?? 0 };
    }
    return { status: "error" };
  } catch {
    return { status: "error" };
  }
}
