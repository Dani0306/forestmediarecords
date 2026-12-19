"use client";

import { useEffect, useId, useState } from "react";
import type { Heat } from "@/data/events";
import { useLang } from "@/lib/i18n";
import type { Dict } from "@/lib/dictionary";
import { BANDS, bandOf, JOYA_API, loadPoll, sendVote, type BandId, type PollApi, type Tally } from "@/lib/joyaVote";

export type PollForced = "open" | "sending" | "voted" | "already" | "error" | "limit";

/** Heat is state: "Palo" burns brightest, "No me llega" sits cold. */
const HEAT: Record<BandId, Heat> = { low: "cold", mid: "warm", high: "white" };
/** Preview numbers (index 0 = score 1). */
const SAMPLE: Tally = [1, 0, 2, 1, 3, 4, 6, 9, 12, 8];

type Phase = "hidden" | "vote" | "sending" | "results";
type Notice = null | "thanks" | "already" | "error" | "limit";

/**
 * The song-of-the-week poll, "Marcador" (picked by the team 2026-12-07 from three directions):
 * "¿Qué te pareció «…»?" scored 1 to 10, the numbers inside three band plates ("No me llega" 1–3,
 * "Buena" 4–7, "Palo" 8–10). One tap votes, one vote per browser (enforced on the server,
 * app/api/joya-vote/route.ts). After voting: the average stamped out of 10 with the verdict and
 * the count beside it, and the same plates holding each band's share, the leading one lit.
 * Before voting the results stay hidden so they don't sway anyone. Not rendered until the store
 * is configured and the week's song is out. `forced` previews a state (?poll=…).
 * `line` is the hero's version: the question and one row of ten keys, then one line with the result.
 * It keeps its height while loading and after the vote, so the copy above it never jumps.
 */
export default function Poll({
  week,
  title,
  forced,
  api = JOYA_API,
  copy,
  className = "mt-8 max-w-[36rem] border-t border-iron/15 pt-6",
  line = false,
}: {
  week: string;
  title: string;
  forced?: PollForced;
  /** Another poll on the same 1-to-10 model (an event's thank-you poll); the song of the week by default. */
  api?: PollApi;
  copy?: Dict["joya"]["poll"];
  className?: string;
  line?: boolean;
}) {
  const { t, lang } = useLang();
  const p = copy ?? t.joya.poll;
  const id = useId();
  const [phase, setPhase] = useState<Phase>(
    forced ? (forced === "voted" || forced === "already" ? "results" : forced === "sending" ? "sending" : "vote") : "hidden",
  );
  const [notice, setNotice] = useState<Notice>(
    forced === "voted" ? "thanks" : forced === "already" || forced === "error" || forced === "limit" ? forced : null,
  );
  const [voted, setVoted] = useState<number | null>(forced === "voted" || forced === "already" || forced === "sending" ? 9 : null);
  const [tally, setTally] = useState<Tally>(SAMPLE);

  useEffect(() => {
    if (forced) return;
    let alive = true;
    // a shared link (/votar → /#votar) jumps here before the page has finished settling (the
    // language swap and the late layout move things): when the poll appears, aim once more,
    // unless the visitor has already started scrolling
    let touched = false;
    const mark = () => {
      touched = true;
    };
    const inputs = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    inputs.forEach((e) => window.addEventListener(e, mark, { passive: true, once: true }));
    const aim = () => {
      if (touched || location.hash !== "#votar") return;
      requestAnimationFrame(() => document.getElementById("votar")?.scrollIntoView({ block: "start" }));
    };
    void loadPoll(week, api).then((state) => {
      if (!alive || !state || !state.configured || !state.open) return;
      if (state.voted && state.tally) {
        setVoted(state.voted);
        setTally(state.tally);
        setPhase("results");
      } else {
        setPhase("vote");
      }
      aim();
    });
    return () => {
      alive = false;
      inputs.forEach((e) => window.removeEventListener(e, mark));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `api` is a constant per poll
  }, [week, forced]);

  if (phase === "hidden") return line ? <div aria-hidden="true" className={`min-h-[4.75rem] ${className}`} /> : null;

  const vote = async (score: number) => {
    if (phase !== "vote") return;
    setVoted(score);
    setPhase("sending");
    setNotice(null);
    const res = await sendVote(week, score, "", api);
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

  const done = phase === "results";
  const total = tally.reduce((a, b) => a + b, 0);
  const average = total ? tally.reduce((sum, n, i) => sum + n * (i + 1), 0) / total : 0;
  const bandCount = (id: BandId) => {
    const b = BANDS.find((x) => x.id === id)!;
    return tally.slice(b.from - 1, b.to).reduce((a, n) => a + n, 0);
  };
  const pct = (n: number) => (total ? Math.round((n / total) * 100) : 0);
  // the verdict: the band most voters chose (a tie goes to the higher band)
  const lead: BandId = [...BANDS].reverse().reduce((best, b) => (bandCount(b.id) > bandCount(best.id) ? b : best)).id;
  const [before, after] = p.verdict[lead].replace("{pct}", String(pct(bandCount(lead)))).split("{band}");
  const number = (n: number) => new Intl.NumberFormat(lang === "es" ? "es-CO" : "en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n);

  const problem = (notice === "error" || notice === "limit") && (
    <p role="alert" className={line ? "text-[0.875rem] leading-snug text-glow" : "readout mt-3 text-[0.62rem] leading-relaxed text-steel"}>
      {notice === "limit" ? p.limit : p.error}
    </p>
  );
  const sendingNote = phase === "sending" && (
    <p role="status" className="sr-only">
      {p.sending}
    </p>
  );

  if (line) {
    return (
      <div role="group" aria-labelledby={`${id}-q`} className={`poll-in min-h-[4.75rem] ${className}`}>
        {done ? (
          <div role="status" data-heat={HEAT[bandOf(Math.round(average) || 1)]} className="poll-in flex min-h-[4.75rem] items-center gap-4">
            <p className="flex shrink-0 items-start gap-1.5">
              <span className="stencil text-[3.5rem] leading-[0.8] [--wdth:64]" style={{ color: "var(--h)" }}>
                {number(average)}
              </span>
              <span className="readout text-[0.75rem] text-iron/80">
                /10<span className="sr-only"> · {p.average}</span>
              </span>
            </p>
            <p id={`${id}-q`} className="text-[0.9375rem] leading-snug text-iron/90">
              {notice === "already" ? p.already : p.thanks}
              <span className="block tabular-nums">
                {p.votes.replace("{n}", String(total))}
                {voted !== null && ` · ${p.yours}: ${voted}`}
              </span>
            </p>
          </div>
        ) : (
          <>
            <div className="flex min-h-6 flex-wrap items-baseline gap-x-3">
              <p id={`${id}-q`} className="text-[0.9375rem] leading-snug text-iron">
                {p.question.replace("{title}", title)}
              </p>
              {problem}
            </div>
            <div className="mt-2 grid grid-cols-10 gap-1">
              {Array.from({ length: 10 }, (_, k) => k + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  data-heat={HEAT[bandOf(n)]}
                  onClick={() => void vote(n)}
                  disabled={phase === "sending"}
                  aria-pressed={voted === n}
                  aria-label={`${n} · ${p.bands[bandOf(n)]}`}
                  className={`poll-key stencil grid h-11 cursor-pointer place-items-center rounded-[2px] border border-iron/25 bg-forge/70 text-[1.25rem] leading-none text-iron [--wdth:70] disabled:cursor-default ${
                    phase === "sending" && voted !== n ? "opacity-40" : ""
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </>
        )}
        {sendingNote}
      </div>
    );
  }

  return (
    <div role="group" aria-labelledby={`${id}-q`} className={className}>
      <p id={`${id}-q`} className="stencil text-[clamp(1.5rem,2.6vw,1.9rem)] leading-[0.95] text-iron [--wdth:80]">
        {p.question.replace("{title}", title)}
      </p>

      {/* the score: the average stamped in its band's heat, the verdict and the count beside it */}
      {done && (
        <div role="status" className="poll-in mt-5 flex items-center gap-5">
          <p data-heat={HEAT[bandOf(Math.round(average) || 1)]} className="flex shrink-0 items-start gap-1.5">
            <span className="stencil text-[clamp(3.5rem,8vw,4.5rem)] leading-[0.8] [--wdth:64]" style={{ color: "var(--h)" }}>
              {number(average)}
            </span>
            <span className="readout text-[0.66rem] text-steel">
              /10<span className="sr-only"> · {p.average}</span>
            </span>
          </p>
          <div className="min-w-0 border-l border-anvil pl-5">
            <p data-heat={HEAT[lead]} className="text-[1.05rem] leading-snug text-iron/85">
              {before}
              <span className="stencil text-[1.25rem] [--wdth:80]" style={{ color: "var(--h)" }}>
                {p.verdictBand[lead]}
              </span>
              {after}
            </p>
            <p className="readout mt-1.5 text-[0.6rem] leading-relaxed text-steel">
              {p.votes.replace("{n}", String(total))}
              {voted !== null && (
                <>
                  {" · "}
                  {p.yours}: <span className="text-glow">{voted}</span>
                </>
              )}
              {notice === "thanks" && <> · {p.thanks}</>}
              {notice === "already" && <> · {p.already}</>}
            </p>
          </div>
        </div>
      )}

      {/* the three band plates: voting, each holds its numbers (rows on phones, 3 · 4 · 3 from
          640px); after voting, the same plates hold their share and the leading one is lit */}
      <div className={`mt-5 grid gap-1.5 ${done ? "grid-cols-3" : "sm:grid-cols-10"}`}>
        {BANDS.map((b, i) => {
          const size = b.to - b.from + 1;
          const lit = done && b.id === lead;
          return (
            <div
              key={b.id}
              data-heat={HEAT[b.id]}
              className={`plate rounded-[3px] border p-2.5 ${lit ? "border-[color:var(--h)]" : "border-anvil"} ${
                done ? "poll-in flex flex-col" : `flex items-center gap-3 sm:block ${size === 4 ? "sm:col-span-4" : "sm:col-span-3"}`
              }`}
              style={{
                ...(done ? { animationDelay: `${80 + i * 50}ms` } : null),
                ...(lit ? { boxShadow: "0 10px 30px -14px color-mix(in oklab, var(--h) 70%, transparent)" } : null),
              }}
            >
              <p className={`flex items-center gap-2 ${done ? "" : "w-[6.75rem] shrink-0 sm:w-auto"}`}>
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full" style={{ background: "var(--h)" }} />
                <span
                  className={`stencil whitespace-nowrap leading-none text-iron ${
                    done ? "text-[clamp(0.8rem,3.2vw,1rem)] [--wdth:74]" : "text-[1rem] [--wdth:76]"
                  }`}
                >
                  {p.bands[b.id]}
                </span>
              </p>
              {done ? (
                <p
                  className={`readout mt-auto pt-3 text-[clamp(1.4rem,6vw,1.75rem)] leading-none tracking-normal ${lit ? "" : "text-iron/60"}`}
                  style={lit ? { color: "var(--h)" } : undefined}
                >
                  {pct(bandCount(b.id))}%
                </p>
              ) : (
                <div className={`grid flex-1 gap-1 sm:mt-2.5 ${size === 4 ? "grid-cols-4" : "grid-cols-3"}`}>
                  {Array.from({ length: size }, (_, k) => b.from + k).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => void vote(n)}
                      disabled={phase === "sending"}
                      aria-pressed={voted === n}
                      aria-label={`${n} · ${p.bands[b.id]}`}
                      className={`poll-key stencil grid h-12 cursor-pointer place-items-center rounded-[2px] border border-anvil bg-forge text-[1.5rem] leading-none text-iron [--wdth:70] disabled:cursor-default ${
                        phase === "sending" && voted !== n ? "opacity-40" : ""
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {problem}
      {sendingNote}
    </div>
  );
}
