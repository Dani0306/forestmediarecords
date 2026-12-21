"use client";

import { useEffect, useId, useState } from "react";
import type { ForgeEvent } from "@/data/events";
import { useLang, useNow } from "@/lib/i18n";
import { loadPoll, RSVP_API, sendVote, type Tally } from "@/lib/joyaVote";

export type RsvpForced = "open" | "sending" | "yes" | "no" | "already" | "error" | "limit";

type Phase = "hidden" | "ask" | "sending" | "done";
type Notice = null | "already" | "error" | "limit";
/** Preview numbers: [coming, not coming]. */
const SAMPLE: Tally = [34, 6];
const YES = 1;
const NO = 2;

/** "23 h 12 min" / "2 d 4 h": the time left, to the minute. */
function left(ms: number) {
  const m = Math.max(0, Math.floor(ms / 60_000));
  const d = Math.floor(m / 1440);
  const h = Math.floor((m % 1440) / 60);
  return d > 0 ? `${d} d ${h} h` : `${h} h ${m % 60} min`;
}

/** The countdown beside the question: its own clock, so only this line re-renders. */
function Left({ start }: { start: number }) {
  const { t } = useLang();
  const now = useNow(30_000);
  if (now === null || now >= start) return null;
  return <span className="readout shrink-0 text-[0.75rem] tabular-nums text-iron/80">{t.hero.rsvp.left.replace("{time}", left(start - now))}</span>;
}

/**
 * The event's RSVP, in the hero's poll line: "¿Vas a estar con nosotros?" with "Ahí estaré" and
 * "Esta vez no", one answer per browser (app/api/event-rsvp/route.ts). After answering, how many
 * confirmed. Keeps the poll line's height in every state, so nothing above it moves. Not shown until
 * the store answers that it is open. `forced` previews a state (/preview/clase-sport?rsvp=…).
 */
export default function RsvpLine({ e, forced, className = "" }: { e: ForgeEvent; forced?: RsvpForced; className?: string }) {
  const { t } = useLang();
  const r = t.hero.rsvp;
  const id = useId();
  const preview = forced === "yes" || forced === "no" || forced === "already";
  const [phase, setPhase] = useState<Phase>(forced ? (preview ? "done" : forced === "sending" ? "sending" : "ask") : "hidden");
  const [notice, setNotice] = useState<Notice>(forced === "already" || forced === "error" || forced === "limit" ? forced : null);
  const [answer, setAnswer] = useState<number | null>(forced === "no" ? NO : preview || forced === "sending" ? YES : null);
  const [tally, setTally] = useState<Tally>(SAMPLE);

  useEffect(() => {
    if (forced) return;
    let alive = true;
    void loadPoll(e.id, RSVP_API).then((state) => {
      if (!alive || !state?.configured || !state.open) return;
      if (state.voted && state.tally) {
        setAnswer(state.voted);
        setTally(state.tally);
        setPhase("done");
      } else setPhase("ask");
    });
    return () => {
      alive = false;
    };
  }, [e.id, forced]);

  const frame = `poll-in min-h-[4.75rem] ${className}`;
  if (phase === "hidden") return <div aria-hidden="true" className={frame} />;

  const send = async (choice: number) => {
    if (phase !== "ask") return;
    setAnswer(choice);
    setPhase("sending");
    setNotice(null);
    const res = await sendVote(e.id, choice, "", RSVP_API);
    if (res.status === "ok" || res.status === "already") {
      setAnswer(res.voted);
      setTally(res.tally);
      setNotice(res.status === "already" ? "already" : null);
      setPhase("done");
    } else {
      setAnswer(null);
      setNotice(res.status);
      setPhase("ask");
    }
  };

  if (phase === "done") {
    const coming = tally[0] ?? 0;
    return (
      <div role="status" data-heat="white" className={`${frame} flex items-center gap-4`}>
        <p className="flex shrink-0 items-baseline gap-2">
          <span aria-hidden="true" className="stencil text-[3.5rem] leading-[0.8] tabular-nums [--wdth:64]" style={{ color: "var(--h)" }}>
            {coming}
          </span>
          <span className="sr-only">{r.count.replace("{n}", String(coming))}</span>
        </p>
        <p className="text-[0.9375rem] leading-snug text-iron/90">
          <span aria-hidden="true" className="block text-iron">{r.count.replace("{n} ", "")}</span>
          {notice === "already" ? r.already : answer === NO ? r.thanksNo : r.thanksYes}{" "}
          <span className="text-iron/70">
            · {r.yours}: {answer === NO ? r.no : r.yes}
          </span>
        </p>
      </div>
    );
  }

  return (
    <div role="group" aria-labelledby={`${id}-q`} className={frame}>
      <div className="flex min-h-6 flex-wrap items-baseline justify-between gap-x-3">
        <p id={`${id}-q`} className="text-[0.9375rem] leading-snug text-iron">
          {r.question}
        </p>
        <Left start={new Date(e.start).getTime()} />
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1">
        {[
          { n: YES, label: r.yes, heat: "white" },
          { n: NO, label: r.no, heat: "cold" },
        ].map((k) => (
          <button
            key={k.n}
            type="button"
            data-heat={k.heat}
            onClick={() => void send(k.n)}
            disabled={phase === "sending"}
            aria-pressed={answer === k.n}
            className={`poll-key stencil grid h-11 cursor-pointer place-items-center rounded-[2px] border border-iron/25 bg-forge/70 text-[1.125rem] leading-none tracking-[0.04em] text-iron uppercase [--wdth:76] disabled:cursor-default ${
              phase === "sending" && answer !== k.n ? "opacity-40" : ""
            }`}
          >
            {k.label}
          </button>
        ))}
      </div>
      {(notice === "error" || notice === "limit") && (
        <p role="alert" className="mt-1.5 text-[0.875rem] leading-snug text-glow">
          {notice === "limit" ? t.joya.poll.limit : t.joya.poll.error}
        </p>
      )}
      {phase === "sending" && (
        <p role="status" className="sr-only">
          {t.joya.poll.sending}
        </p>
      )}
    </div>
  );
}
