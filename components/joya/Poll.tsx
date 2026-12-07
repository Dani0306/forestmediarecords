"use client";

import { useEffect, useId, useState } from "react";
import type { Heat } from "@/data/events";
import { useLang } from "@/lib/i18n";
import { BANDS, bandOf, loadPoll, sendVote, type BandId, type Tally } from "@/lib/joyaVote";

export type PollForced = "open" | "sending" | "voted" | "already" | "error" | "limit";

/** Heat is state: "Palo" burns brightest, "No me llega" sits cold. */
const HEAT: Record<BandId, Heat> = { low: "cold", mid: "warm", high: "white" };
/** Preview numbers (index 0 = score 1). */
const SAMPLE: Tally = [1, 0, 2, 1, 3, 4, 6, 9, 12, 8];

type Phase = "hidden" | "vote" | "sending" | "results";
type Notice = null | "thanks" | "already" | "error" | "limit";

/**
 * The song-of-the-week poll: "¿Qué te pareció «…»?" scored 1 to 10, the numbers grouped under
 * their bands ("No me llega" 1–3, "Buena" 4–7, "Palo" 8–10; the team's scale, 2026-12-07).
 * One tap votes, one vote per browser (enforced on the server, app/api/joya-vote/route.ts).
 * After voting: the average out of 10, how the votes split across the bands, and the visitor's
 * own score. Before voting the results stay hidden so they don't sway anyone. Not rendered until
 * the store is configured and the week's song is out. `forced` previews a state (?poll=…).
 */
export default function Poll({ week, title, forced }: { week: string; title: string; forced?: PollForced }) {
  const { t, lang } = useLang();
  const p = t.joya.poll;
  const id = useId();
  const [phase, setPhase] = useState<Phase>(
    forced ? (forced === "voted" || forced === "already" ? "results" : forced === "sending" ? "sending" : "vote") : "hidden",
  );
  const [notice, setNotice] = useState<Notice>(
    forced === "voted" ? "thanks" : forced === "already" || forced === "error" || forced === "limit" ? forced : null,
  );
  const [voted, setVoted] = useState<number | null>(forced === "voted" || forced === "already" || forced === "sending" ? 9 : null);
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

  const vote = async (score: number) => {
    if (phase !== "vote") return;
    setVoted(score);
    setPhase("sending");
    setNotice(null);
    const res = await sendVote(week, score);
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

  const total = tally.reduce((a, b) => a + b, 0);
  const average = total ? tally.reduce((sum, n, i) => sum + n * (i + 1), 0) / total : 0;
  const bandCount = (from: number, to: number) => tally.slice(from - 1, to).reduce((a, b) => a + b, 0);
  const pct = (n: number) => (total ? Math.round((n / total) * 100) : 0);
  const number = (n: number) => new Intl.NumberFormat(lang === "es" ? "es-CO" : "en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n);
  const question = p.question.replace("{title}", title);

  return (
    <div role="group" aria-labelledby={`${id}-q`} className="mt-8 max-w-[36rem] border-t border-iron/15 pt-6">
      <p id={`${id}-q`} className="stencil text-[clamp(1.35rem,2vw,1.6rem)] leading-[0.95] text-iron [--wdth:80]">
        {question}
      </p>
      <p className="mt-1.5 text-[0.95rem] leading-snug text-iron/75">{p.why}</p>

      {phase === "results" ? (
        <div role="status" className="mt-5">
          {/* the average, out of 10, in the heat of its band */}
          <p data-heat={HEAT[bandOf(Math.round(average) || 1)]} className="flex items-baseline gap-3">
            <span className="readout text-[2.25rem] leading-none tracking-normal" style={{ color: "var(--h)" }}>
              {number(average)}
            </span>
            <span className="readout text-[0.7rem] text-steel">/ 10 · {p.average}</span>
          </p>
          {/* the verdict: the band most voters chose (a tie goes to the higher band) */}
          {(() => {
            const lead = [...BANDS].reverse().reduce((best, b) =>
              bandCount(b.from, b.to) > bandCount(best.from, best.to) ? b : best,
            );
            const [before, after] = p.verdict[lead.id].replace("{pct}", String(pct(bandCount(lead.from, lead.to)))).split("{band}");
            return (
              <p data-heat={HEAT[lead.id]} className="stencil mt-3 text-balance text-[clamp(1.35rem,2.4vw,1.75rem)] leading-[0.95] text-iron [--wdth:78]">
                {before}
                <span style={{ color: "var(--h)" }}>{p.verdictBand[lead.id]}</span>
                {after}
              </p>
            );
          })()}
          <ul className="mt-4">
            {[...BANDS].reverse().map((b) => {
              const n = bandCount(b.from, b.to);
              const mine = voted !== null && bandOf(voted) === b.id;
              return (
                <li key={b.id} data-heat={HEAT[b.id]} className="flex items-center gap-4 border-b border-iron/10 py-2.5">
                  <span className="w-32 shrink-0">
                    <span className="stencil block text-[1.1rem] leading-none text-iron [--wdth:82]">{p.bands[b.id]}</span>
                    <span className="readout mt-1 block text-[0.56rem] text-steel">
                      {b.from}–{b.to}
                      {mine && voted !== null && <span className="text-glow"> · {p.yours}: {voted}</span>}
                    </span>
                  </span>
                  <span aria-hidden="true" className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-anvil">
                    <span
                      className="heat-bar absolute inset-0 origin-left rounded-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[var(--ease-hammer)]"
                      style={{ transform: `scaleX(${grown ? pct(n) / 100 : 0})` }}
                    />
                  </span>
                  <span className="readout w-12 shrink-0 text-right text-[0.8rem] tracking-normal text-iron">{pct(n)}%</span>
                </li>
              );
            })}
          </ul>
          <p className="readout mt-3 text-[0.62rem] text-steel">
            {p.votes.replace("{n}", String(total))}
            {notice === "thanks" && <span className="text-iron"> · {p.thanks}</span>}
            {notice === "already" && <span className="text-iron"> · {p.already}</span>}
          </p>
        </div>
      ) : (
        <>
          {/* the ten scores under their bands: stacked on phones, one row of ten from 640px */}
          <div className="mt-4 flex flex-col gap-3 sm:grid sm:grid-cols-10 sm:gap-x-1.5">
            {BANDS.map((b) => {
              const size = b.to - b.from + 1;
              return (
                <div key={b.id} data-heat={HEAT[b.id]} className={size === 4 ? "sm:col-span-4" : "sm:col-span-3"}>
                  <p className="readout mb-1.5 flex items-center gap-2 text-[0.6rem] text-iron/85">
                    <span aria-hidden="true" className="heat-bar block h-1 w-5 rounded-full" />
                    {p.bands[b.id]}
                  </p>
                  <div className={`grid gap-1.5 ${size === 4 ? "grid-cols-4" : "grid-cols-3"}`}>
                    {Array.from({ length: size }, (_, k) => b.from + k).map((n) => {
                      const chosen = voted === n;
                      return (
                        <button
                          key={n}
                          type="button"
                          onClick={() => void vote(n)}
                          disabled={phase === "sending"}
                          aria-pressed={chosen}
                          aria-label={`${n} · ${p.bands[b.id]}`}
                          className={`stencil grid min-h-12 cursor-pointer place-items-center rounded-[3px] border text-[1.35rem] leading-none text-iron transition-colors [--wdth:72] disabled:cursor-default ${
                            chosen ? "border-ember" : "border-anvil hover:border-ember/70"
                          } ${phase === "sending" && !chosen ? "opacity-50" : ""}`}
                          style={chosen ? { background: "color-mix(in oklab, var(--h) 14%, transparent)" } : undefined}
                        >
                          {n}
                        </button>
                      );
                    })}
                  </div>
                </div>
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
