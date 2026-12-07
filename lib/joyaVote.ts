/**
 * Client side of the song-of-the-week poll (app/api/joya-vote/route.ts). Never throws: every call
 * resolves to a plain result the component can show. Whether this browser already voted comes
 * from the server (its httpOnly cookie), which is also what enforces one vote.
 */
export type Choice = "good" | "fine" | "bad";
export const CHOICES: Choice[] = ["good", "fine", "bad"];
export type Tally = Record<Choice, number>;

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

export async function loadPoll(week: string): Promise<PollState | null> {
  try {
    const res = await fetch(`/api/joya-vote?week=${encodeURIComponent(week)}`, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as PollState;
  } catch {
    return null;
  }
}

export async function sendVote(week: string, choice: Choice, website = ""): Promise<VoteResult> {
  try {
    const res = await fetch("/api/joya-vote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ week, choice, website }),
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
