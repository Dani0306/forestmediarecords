"use client";

import Image from "next/image";
import { useEffect, useId, useState, useSyncExternalStore } from "react";
import type { Participant } from "@/data/tiraderas";
import {
  castFinalVote,
  ensureFinalPoll,
  getFinalServerSnapshot,
  getFinalSnapshot,
  subscribeFinalPoll,
  type FinalNotice,
  type FinalPhase,
  type FinalTally,
} from "@/lib/finalVote";
import { events } from "@/data/events";
import { formatDateParts, useLang } from "@/lib/i18n";

export type FinalPollForced = "open" | "sending" | "voted" | "already" | "closed" | "error" | "limit";

/** Preview numbers. */
const SAMPLE = [28, 17];

const idOf = (p: Participant) => p.name.toLowerCase();

/**
 * "¿Quién gana la gran final?": two options, one per finalist (prompts/012-final-poll.md).
 * One tap votes, one vote per browser (enforced on the server, app/api/final-vote/route.ts).
 * Voting is open until the final starts; after voting (or once it has closed) the split of
 * the votes shows. Before voting the results stay hidden so they don't sway anyone. Not rendered
 * until the store is configured. Every copy on the page (the hero's two spots and the Tiraderas
 * section) reads one shared state (lib/finalVote.ts). `compact` is the hero's smaller form.
 * `forced` previews a state (/preview/final-poll) and touches nothing real. The heat colour
 * (`--h`) comes from the section around it.
 */
export default function FinalPoll({
  event,
  players,
  forced,
  compact = false,
  className = "mt-10 lg:mt-14",
}: {
  event: string;
  players: [Participant, Participant];
  forced?: FinalPollForced;
  compact?: boolean;
  className?: string;
}) {
  const { t, lang } = useLang();
  const p = t.tiraderas.final.poll;
  const start = events.find((x) => x.id === event)?.start;
  const closesAt = start ? p.closes.replace("{time}", formatDateParts(start, lang).time) : "";
  const qid = useId();
  const [a, b] = players;

  const shared = useSyncExternalStore(subscribeFinalPoll, getFinalSnapshot, getFinalServerSnapshot);
  useEffect(() => {
    if (!forced) void ensureFinalPoll(event);
  }, [event, forced]);

  // a previewed state replaces the shared one
  const forcedView = forced
    ? {
        phase: (forced === "voted" || forced === "already" || forced === "closed" ? "results" : forced === "sending" ? "sending" : "vote") as FinalPhase,
        open: forced !== "closed",
        voted: forced === "voted" || forced === "already" || forced === "sending" ? idOf(b) : null,
        tally: { [idOf(a)]: SAMPLE[0], [idOf(b)]: SAMPLE[1] } as FinalTally,
        notice: (forced === "voted" ? "thanks" : forced === "already" || forced === "error" || forced === "limit" ? forced : null) as FinalNotice,
      }
    : null;
  const { phase, open, voted, notice } = forcedView ?? shared;
  const tally: FinalTally = (forcedView ?? shared).tally ?? {};

  // the split grows from nothing once the results are on screen (none under reduced motion, in CSS)
  const [grown, setGrown] = useState(Boolean(forced));
  useEffect(() => {
    if (phase !== "results" || grown) return;
    const raf = requestAnimationFrame(() => setGrown(true));
    return () => cancelAnimationFrame(raf);
  }, [phase, grown]);

  if (phase === "hidden") return null;

  const vote = (choice: string) => {
    if (!forced) void castFinalVote(event, choice);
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
        onClick={() => vote(id)}
        disabled={phase === "sending"}
        aria-pressed={chosen}
        aria-label={p.vote.replace("{name}", pl.name)}
        className={`poll-key group flex min-h-11 cursor-pointer rounded-[3px] border bg-forge text-left disabled:cursor-default ${compact ? "items-center gap-3 p-2" : "flex-col gap-3 p-2.5 sm:flex-row sm:items-center sm:gap-4 sm:p-3"} ${
          chosen ? "border-[var(--h)]" : "border-anvil"
        } ${phase === "sending" && !chosen ? "opacity-40" : ""}`}
      >
        {pl.photo && (
          <span className={`iron-photo relative block overflow-hidden rounded-[2px] ${compact ? "size-12 shrink-0 sm:size-14" : "aspect-[5/4] w-full sm:aspect-square sm:w-24 sm:shrink-0 lg:w-28"}`}>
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
        <span className="flex min-w-0 flex-col gap-1.5">
          <span className={`stencil min-w-0 break-words leading-[0.9] text-iron [--wdth:72] ${compact ? "whitespace-nowrap text-[1.05rem] sm:text-[1.5rem] lg:text-[1.75rem]" : "text-[clamp(1.5rem,5.5vw,2.25rem)] lg:text-[2.75rem]"}`}>{pl.name}</span>
          {/* the call to vote, on every option: it reads as a ballot, not a link */}
          <span aria-hidden="true" className="readout inline-flex items-center gap-1.5 text-[0.6rem] text-glow">
            <span className="block size-2.5 rounded-full border border-current" style={chosen ? { background: "currentColor" } : undefined} />
            {p.cta}
          </span>
        </span>
      </button>
    );
  };

  return (
    <div role="group" aria-labelledby={`${qid}-q`} className={`plate relative overflow-hidden rounded-[3px] border border-anvil ${compact ? "p-3.5 sm:p-5" : "p-5 sm:p-7"} ${className}`}>
      <span aria-hidden="true" className="heat-bar absolute inset-x-0 top-0 block h-[3px]" />
      {/* it says what it is: a poll, live while voting is open, and when it closes */}
      <div className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 ${compact ? "mb-2" : "mb-3"}`}>
        <span
          className="readout inline-flex items-center gap-2 rounded-[2px] border px-2 py-1 text-[0.62rem] tracking-[0.16em]"
          style={{ borderColor: "var(--h)", color: "var(--h)" }}
        >
          {open && <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-[var(--h)]" />}
          {p.label}
          {phase === "results" && <span className="text-iron/70">· {p.results}</span>}
        </span>
        {open && closesAt && <span className="readout text-[0.6rem] text-steel">{closesAt}</span>}
      </div>
      <p id={`${qid}-q`} className={`stencil leading-[0.92] text-iron [--wdth:76] ${compact ? "text-[clamp(1.35rem,5.5vw,1.9rem)]" : "text-[clamp(1.75rem,3.6vw,2.6rem)]"}`}>
        {p.question}
      </p>

      {phase !== "results" && <p className={`mt-1.5 text-iron/75 ${compact ? "text-[0.85rem]" : "text-[0.95rem]"}`}>{p.hint}</p>}

      {phase === "results" ? (
        <div role="status" className={`poll-in ${compact ? "mt-4" : "mt-6"}`}>
          <div className="flex items-end justify-between gap-4">
            {[a, b].map((pl, i) => {
              const id = idOf(pl);
              const share = pct(id === idOf(a) ? na : nb);
              return (
                <p key={id} className={`min-w-0 ${i === 1 ? "text-right" : ""}`}>
                  <span
                    className={`readout block leading-none tracking-normal ${compact ? "text-[clamp(1.9rem,7vw,2.75rem)]" : "text-[clamp(2.5rem,8vw,4rem)]"} ${lead === id ? "" : "text-iron/60"}`}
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
          <div className={`grid grid-cols-2 gap-2.5 sm:gap-4 ${compact ? "mt-3.5" : "mt-5"}`}>{[a, b].map(option)}</div>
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
