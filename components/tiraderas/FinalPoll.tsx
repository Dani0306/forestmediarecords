"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import type { Participant } from "@/data/tiraderas";
import { loadFinalPoll, sendFinalVote, type FinalTally } from "@/lib/finalVote";
import { useLang } from "@/lib/i18n";

export type FinalPollForced = "open" | "sending" | "voted" | "already" | "closed" | "error" | "limit";

type Phase = "hidden" | "vote" | "sending" | "results";
type Notice = null | "thanks" | "already" | "error" | "limit";

/** Preview numbers. */
const SAMPLE = [28, 17];

const idOf = (p: Participant) => p.name.toLowerCase();

/**
 * "¿Quién gana la gran final?": two options, one per finalist (prompts/012-final-poll.md).
 * One tap votes, one vote per browser (enforced on the server, app/api/final-vote/route.ts).
 * Voting is open until the final starts; after voting (or once it has closed) the split of
 * the votes shows. Before voting the results stay hidden so they don't sway anyone. Not rendered
 * until the store is configured. `forced` previews a state (/preview/final-poll).
 * The heat colour (`--h`) comes from the section around it.
 */
export default function FinalPoll({
  event,
  players,
  forced,
}: {
  event: string;
  players: [Participant, Participant];
  forced?: FinalPollForced;
}) {
  const { t } = useLang();
  const p = t.tiraderas.final.poll;
  const qid = useId();
  const [a, b] = players;
  const [phase, setPhase] = useState<Phase>(
    forced ? (forced === "voted" || forced === "already" || forced === "closed" ? "results" : forced === "sending" ? "sending" : "vote") : "hidden",
  );
  const [open, setOpen] = useState(forced !== "closed");
  const [notice, setNotice] = useState<Notice>(
    forced === "voted" ? "thanks" : forced === "already" || forced === "error" || forced === "limit" ? forced : null,
  );
  const [voted, setVoted] = useState<string | null>(forced === "voted" || forced === "already" || forced === "sending" ? idOf(b) : null);
  const [tally, setTally] = useState<FinalTally>({ [idOf(a)]: SAMPLE[0], [idOf(b)]: SAMPLE[1] });
  const [grown, setGrown] = useState(Boolean(forced));

  useEffect(() => {
    if (forced) return;
    let alive = true;
    void loadFinalPoll(event).then((state) => {
      if (!alive || !state || !state.configured) return;
      if (state.tally && (state.voted || !state.open)) {
        setVoted(state.voted);
        setTally(state.tally);
        setOpen(state.open);
        setPhase("results");
      } else if (state.open) {
        setPhase("vote");
      }
    });
    return () => {
      alive = false;
    };
  }, [event, forced]);

  // the split grows from nothing once the results are on screen (none under reduced motion, in CSS)
  useEffect(() => {
    if (phase !== "results" || grown) return;
    const raf = requestAnimationFrame(() => setGrown(true));
    return () => cancelAnimationFrame(raf);
  }, [phase, grown]);

  if (phase === "hidden") return null;

  const vote = async (choice: string) => {
    if (phase !== "vote") return;
    setVoted(choice);
    setPhase("sending");
    setNotice(null);
    const res = await sendFinalVote(event, choice);
    if (res.status === "ok" || res.status === "already") {
      setVoted(res.voted);
      setTally(res.tally);
      setNotice(res.status === "ok" ? "thanks" : "already");
      setPhase("results");
    } else if (res.status === "closed") {
      // the final started while the page was open: show how it went
      setVoted(null);
      const state = await loadFinalPoll(event);
      if (state?.tally) setTally(state.tally);
      setOpen(false);
      setPhase("results");
    } else {
      setVoted(null);
      setNotice(res.status);
      setPhase("vote");
    }
  };

  const na = tally[idOf(a)] ?? 0;
  const nb = tally[idOf(b)] ?? 0;
  const total = na + nb;
  const pct = (n: number) => (total ? Math.round((n / total) * 100) : 0);
  const lead = na === nb ? null : na > nb ? idOf(a) : idOf(b);
  const mine = (id: string) => voted === id;

  const option = (pl: Participant) => {
    const id = idOf(pl);
    const chosen = mine(id);
    return (
      <button
        key={id}
        type="button"
        onClick={() => void vote(id)}
        disabled={phase === "sending"}
        aria-pressed={chosen}
        aria-label={p.vote.replace("{name}", pl.name)}
        className={`poll-key group flex min-h-11 cursor-pointer flex-col gap-3 rounded-[3px] border bg-forge p-2.5 text-left disabled:cursor-default sm:flex-row sm:items-center sm:gap-4 sm:p-3 ${
          chosen ? "border-[var(--h)]" : "border-anvil"
        } ${phase === "sending" && !chosen ? "opacity-40" : ""}`}
      >
        {pl.photo && (
          <span className="iron-photo relative block aspect-[5/4] w-full overflow-hidden rounded-[2px] sm:aspect-square sm:w-24 sm:shrink-0 lg:w-28">
            <Image
              src={pl.photo.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 112px, (min-width: 640px) 96px, 45vw"
              className="object-cover"
              style={{ objectPosition: "50% 20%" }}
            />
          </span>
        )}
        <span className="stencil break-words text-[clamp(1.5rem,5.5vw,2.25rem)] leading-[0.9] text-iron [--wdth:72] lg:text-[2.75rem]">{pl.name}</span>
      </button>
    );
  };

  return (
    <div role="group" aria-labelledby={`${qid}-q`} className="plate relative mt-10 overflow-hidden rounded-[3px] border border-anvil p-5 sm:p-7 lg:mt-14">
      <span aria-hidden="true" className="heat-bar absolute inset-x-0 top-0 block h-[3px]" />
      <p id={`${qid}-q`} className="stencil text-[clamp(1.75rem,3.6vw,2.6rem)] leading-[0.92] text-iron [--wdth:76]">
        {p.question}
      </p>

      {phase === "results" ? (
        <div role="status" className="poll-in mt-6">
          <div className="flex items-end justify-between gap-4">
            {[a, b].map((pl, i) => {
              const id = idOf(pl);
              const share = pct(id === idOf(a) ? na : nb);
              return (
                <p key={id} className={`min-w-0 ${i === 1 ? "text-right" : ""}`}>
                  <span
                    className={`readout block text-[clamp(2.5rem,8vw,4rem)] leading-none tracking-normal ${lead === id ? "" : "text-iron/60"}`}
                    style={lead === id ? { color: "var(--h)" } : undefined}
                  >
                    {share}%
                  </span>
                  <span className="stencil mt-2 block break-words text-[clamp(1.1rem,3.4vw,1.5rem)] leading-none text-iron [--wdth:76]">
                    {pl.name}
                  </span>
                </p>
              );
            })}
          </div>
          {/* the split: each finalist's share of the votes, side by side */}
          <div aria-hidden="true" className="mt-4 flex h-2 gap-[3px]">
            {[a, b].map((pl) => {
              const id = idOf(pl);
              const n = id === idOf(a) ? na : nb;
              return (
                <span
                  key={id}
                  className="block h-full origin-left rounded-full motion-safe:transition-[flex-grow] motion-safe:duration-700 motion-safe:ease-[var(--ease-hammer)]"
                  style={{
                    flexGrow: grown ? Math.max(n, total ? 0.3 : 1) : 1,
                    background: lead === id ? "var(--h)" : "color-mix(in oklab, var(--color-iron) 30%, transparent)",
                  }}
                />
              );
            })}
          </div>
          <p className="readout mt-4 text-[0.62rem] leading-relaxed text-steel">
            {total === 1 ? p.votesOne : p.votes.replace("{n}", String(total))}
            {voted && (
              <>
                {" · "}
                {p.yours}: <span className="text-glow">{[a, b].find((x) => idOf(x) === voted)?.name}</span>
              </>
            )}
            {!open && <> · {p.closed}</>}
            {notice === "thanks" && <> · {p.thanks}</>}
            {notice === "already" && <> · {p.already}</>}
          </p>
        </div>
      ) : (
        <>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">{[a, b].map(option)}</div>
          {(notice === "error" || notice === "limit") && (
            <p role="alert" className="readout mt-3 text-[0.62rem] leading-relaxed text-steel">
              {notice === "limit" ? p.limit : p.error}
            </p>
          )}
          {phase === "sending" && (
            <p role="status" className="sr-only">
              {p.sending}
            </p>
          )}
        </>
      )}
    </div>
  );
}
