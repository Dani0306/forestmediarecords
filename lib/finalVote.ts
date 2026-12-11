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

/* ── One shared poll state ────────────────────────────────────────────────────────────────
 * The poll shows in the hero (phones: above the flyer; desktop: under the headline) and in
 * the Tiraderas section. They all read this one store, so a vote cast in one shows in the
 * others at once and the page asks the server once, not once per copy. Client only. */
export type FinalPhase = "hidden" | "vote" | "sending" | "results";
export type FinalNotice = null | "thanks" | "already" | "error" | "limit";
export type FinalSnapshot = {
  phase: FinalPhase;
  /** Voting is still open (the final hasn't started). */
  open: boolean;
  voted: string | null;
  tally: FinalTally | null;
  notice: FinalNotice;
};

const HIDDEN: FinalSnapshot = { phase: "hidden", open: true, voted: null, tally: null, notice: null };
let snapshot: FinalSnapshot = HIDDEN;
let loadedFor: string | null = null;
const listeners = new Set<() => void>();
const set = (next: Partial<FinalSnapshot>) => {
  snapshot = { ...snapshot, ...next };
  listeners.forEach((l) => l());
};

export const subscribeFinalPoll = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};
export const getFinalSnapshot = () => snapshot;
export const getFinalServerSnapshot = () => HIDDEN;

/** Ask the server once (the first copy on screen does it). */
export async function ensureFinalPoll(event: string) {
  if (loadedFor === event) return;
  loadedFor = event;
  const state = await loadFinalPoll(event);
  if (!state || !state.configured) {
    loadedFor = null; // try again the next time a copy mounts
    return;
  }
  if (state.tally && (state.voted || !state.open)) {
    set({ phase: "results", open: state.open, voted: state.voted, tally: state.tally });
  } else if (state.open) {
    set({ phase: "vote", open: true });
  }
}

/** Cast the vote; every copy of the poll follows the result. */
export async function castFinalVote(event: string, choice: string) {
  if (snapshot.phase !== "vote") return;
  set({ voted: choice, phase: "sending", notice: null });
  const res = await sendFinalVote(event, choice);
  if (res.status === "ok" || res.status === "already") {
    set({ voted: res.voted, tally: res.tally, notice: res.status === "ok" ? "thanks" : "already", phase: "results" });
  } else if (res.status === "closed") {
    // the final started while the page was open: show how it went
    const state = await loadFinalPoll(event);
    set({ voted: null, open: false, phase: "results", ...(state?.tally ? { tally: state.tally } : {}) });
  } else {
    set({ voted: null, notice: res.status, phase: "vote" });
  }
}
