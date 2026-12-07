"use client";

import { useEffect, useId, useState } from "react";
import type { Heat } from "@/data/events";
import { useLang } from "@/lib/i18n";
import { CHOICES, loadPoll, sendVote, type Choice, type Tally } from "@/lib/joyaVote";

export type PollForced = "open" | "sending" | "voted" | "already" | "error" | "limit";

/** Heat is state: the best answer burns brightest, the worst sits cold. */
const HEAT: Record<Choice, Heat> = { good: "white", fine: "warm", bad: "cold" };
const SAMPLE: Tally = { good: 41, fine: 12, bad: 3 };

type Phase = "hidden" | "vote" | "sending" | "results";
type Notice = null | "thanks" | "already" | "error" | "limit";

/**
 * The song-of-the-week poll: "¿Qué te pareció «…»?" with Buena · Regular · Mala, one tap to vote,
 * one vote per browser (enforced on the server, app/api/joya-vote/route.ts). After voting the
 * visitor sees how everyone voted; before, the results stay hidden so they don't sway anyone.
 * Not rendered until the store is configured and the week's song is out. `forced` previews a
 * state on /preview/joya-oculta (?poll=…).
 */
export default function Poll({ week, title, forced }: { week: string; title: string; forced?: PollForced }) {
  const { t } = useLang();
  const p = t.joya.poll;
  const id = useId();
  const [phase, setPhase] = useState<Phase>(
    forced ? (forced === "voted" || forced === "already" ? "results" : forced === "sending" ? "sending" : "vote") : "hidden",
  );
  const [notice, setNotice] = useState<Notice>(
    forced === "voted" ? "thanks" : forced === "already" || forced === "error" || forced === "limit" ? forced : null,
  );
  const [voted, setVoted] = useState<Choice | null>(forced === "voted" || forced === "already" || forced === "sending" ? "good" : null);
  const [tally, setTally] = useState<Tally>(SAMPLE);
  const [grown, setGrown] = useState(Boolean(forced));

  useEffect(() => {
    if (forced) return;
    let alive = true;
    void loadPoll(week).then((state) => {
      if (!alive || !state || !state.configured || !state.open) return;
      if (state.voted && state.tally) {
        setVoted(state.voted);
        setTally(state.tally);
        setPhase("results");
      } else {
        setPhase("vote");
      }
    });
    return () => {
      alive = false;
    };
  }, [week, forced]);

  // the bars grow from zero once the results are on screen (CSS transition; none under reduced motion)
  useEffect(() => {
    if (phase !== "results" || grown) return;
    const raf = requestAnimationFrame(() => setGrown(true));
    return () => cancelAnimationFrame(raf);
  }, [phase, grown]);

  if (phase === "hidden") return null;

  const vote = async (choice: Choice) => {
    if (phase !== "vote") return;
    setVoted(choice);
    setPhase("sending");
    setNotice(null);
    const res = await sendVote(week, choice);
    if (res.status === "ok" || res.status === "already") {
      setVoted(res.voted);
      setTally(res.tally);
      setNotice(res.status === "ok" ? "thanks" : "already");
      setPhase("results");
    } else {
      setVoted(null);
      setNotice(res.status);
      setPhase("vote");
    }
  };

  const total = tally.good + tally.fine + tally.bad;
  const pct = (c: Choice) => (total ? Math.round((tally[c] / total) * 100) : 0);
  const question = p.question.replace("{title}", title);

  return (
    <div role="group" aria-labelledby={`${id}-q`} className="mt-8 max-w-[36rem] border-t border-iron/15 pt-6">
      <p id={`${id}-q`} className="stencil text-[clamp(1.35rem,2vw,1.6rem)] leading-[0.95] text-iron [--wdth:80]">
        {question}
      </p>
      <p className="mt-1.5 text-[0.95rem] leading-snug text-iron/75">{p.why}</p>

      {phase === "results" ? (
        <div role="status" className="mt-5">
          <ul>
            {CHOICES.map((c) => (
              <li key={c} data-heat={HEAT[c]} className="flex items-center gap-4 border-b border-iron/10 py-2.5">
                <span className="w-24 shrink-0">
                  <span className="stencil block text-[1.15rem] leading-none text-iron [--wdth:82]">{p[c]}</span>
                  {voted === c && <span className="readout mt-1 block text-[0.56rem] text-glow">{p.yours}</span>}
                </span>
                <span aria-hidden="true" className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-anvil">
                  <span
                    className="heat-bar absolute inset-0 origin-left rounded-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[var(--ease-hammer)]"
                    style={{ transform: `scaleX(${grown ? pct(c) / 100 : 0})` }}
                  />
                </span>
                <span className="readout w-12 shrink-0 text-right text-[0.8rem] tracking-normal text-iron">{pct(c)}%</span>
              </li>
            ))}
          </ul>
          <p className="readout mt-3 text-[0.62rem] text-steel">
            {p.votes.replace("{n}", String(total))}
            {notice === "thanks" && <span className="text-iron"> · {p.thanks}</span>}
            {notice === "already" && <span className="text-iron"> · {p.already}</span>}
          </p>
        </div>
      ) : (
        <>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {CHOICES.map((c) => {
              const chosen = voted === c;
              return (
                <button
                  key={c}
                  type="button"
                  data-heat={HEAT[c]}
                  onClick={() => void vote(c)}
                  disabled={phase === "sending"}
                  aria-pressed={chosen}
                  className={`flex min-h-16 cursor-pointer flex-col items-center justify-center gap-2 rounded-[3px] border px-2 py-3 transition-colors disabled:cursor-default ${
                    chosen ? "border-ember" : "border-anvil hover:border-ember/70"
                  } ${phase === "sending" && !chosen ? "opacity-50" : ""}`}
                  style={chosen ? { background: "color-mix(in oklab, var(--h) 12%, transparent)" } : undefined}
                >
                  <span className="stencil text-[1.25rem] leading-none text-iron [--wdth:82]">{p[c]}</span>
                  <span aria-hidden="true" className="heat-bar block h-1.5 w-8 rounded-full" />
                </button>
              );
            })}
          </div>
          {(notice === "error" || notice === "limit") && (
            <p role="alert" className="readout mt-3 text-[0.62rem] leading-relaxed text-steel">
              {notice === "limit" ? p.limit : p.error}
            </p>
          )}
          {phase === "sending" && <p role="status" className="sr-only">{p.sending}</p>}
        </>
      )}
    </div>
  );
}
