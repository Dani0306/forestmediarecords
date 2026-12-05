"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { artists } from "@/data/artists";
import { joyaOculta, weekLabel, type JoyaSong, type JoyaWeek } from "@/data/joyaOculta";
import { useLang } from "@/lib/i18n";
import { usePreviewPlayer } from "@/lib/usePreviewPlayer";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Spotify, YouTube } from "./icons";

const pad = (n: number) => String(n).padStart(2, "0");
const keyOf = (s: JoyaSong) => `joya-${s.artist}-${s.title}`;
const nameOf = (slug: string) => artists.find((a) => a.slug === slug)?.name ?? slug;

/** The record inside a sleeve; its label is the cover. It rises out of the chosen sleeve and turns while playing. */
function Record({ song }: { song: JoyaSong }) {
  return (
    <span aria-hidden="true" className="joya-record absolute inset-[5%] z-0">
      <span className="joya-spin block size-full">
        <span className="record-face relative block size-full rounded-full">
          <span className="absolute inset-[31%] overflow-hidden rounded-full border-[3px] border-scale bg-ember">
            {song.cover ? (
              <Image src={song.cover.src} alt="" fill sizes="120px" className="object-cover" />
            ) : (
              <Image src="/brand/logo-512.webp" alt="" fill sizes="120px" className="scale-90 object-contain" />
            )}
          </span>
          <span className="absolute top-1/2 left-1/2 size-[3%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-forge" />
        </span>
      </span>
      <span className="record-sheen absolute inset-0 rounded-full" />
    </span>
  );
}

/**
 * "La joya oculta de esta semana": one lesser-known song per artist, standing in a record
 * crate. Sleeves lean back in the crate; the chosen one stands up and is pulled out, its
 * record rising out of the top, and its details sit under the crate with a ~30 s preview
 * (our own clip, one player for the whole page), Spotify and YouTube. On phones the crate
 * swipes sideways and the record nearest the middle is the chosen one. Hidden while the
 * week has no songs. `forced` previews the playing and error states (/preview/joya-oculta).
 */
export default function JoyaOculta({
  week = joyaOculta,
  forced,
}: {
  week?: JoyaWeek;
  forced?: "playing" | "error";
}) {
  const { t, lang } = useLang();
  const { playing, failed, toggle, bar } = usePreviewPlayer();
  const [active, setActive] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const sleeves = useRef<(HTMLButtonElement | null)[]>([]);
  const frame = useRef(0);
  const steering = useRef(false);
  const steerTimer = useRef<number | undefined>(undefined);

  // phones: while the visitor swipes, the record nearest the middle is the chosen one
  const follow = useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const el = strip.current;
      if (!el || steering.current || el.scrollWidth <= el.clientWidth + 4) return;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let gap = Infinity;
      sleeves.current.forEach((s, i) => {
        if (!s) return;
        const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid);
        if (d < gap) {
          gap = d;
          best = i;
        }
      });
      setActive(best);
    });
  }, []);

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      window.clearTimeout(steerTimer.current);
    },
    [],
  );

  const songs = week.songs;
  if (songs.length === 0) return null;

  const n = songs.length;
  const i = Math.min(active, n - 1);
  const song = songs[i];
  const key = keyOf(song);
  const artist = nameOf(song.artist);
  const isPlaying = forced === "playing" || playing === key;
  const isFailed = forced === "error" || failed === key;
  const label = weekLabel(week, lang);

  const pick = (next: number, focus = false) => {
    const j = (next + n) % n;
    setActive(j);
    const el = strip.current;
    const s = sleeves.current[j];
    if (el && s && el.scrollWidth > el.clientWidth + 4) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // the programmatic scroll shouldn't re-pick the records it passes on the way
      steering.current = true;
      window.clearTimeout(steerTimer.current);
      steerTimer.current = window.setTimeout(() => (steering.current = false), reduce ? 50 : 700);
      el.scrollTo({ left: s.offsetLeft - (el.clientWidth - s.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
    }
    if (focus) s?.focus({ preventScroll: true });
  };

  return (
    <section id="joya" aria-labelledby="joya-title" className="overflow-clip border-t border-anvil">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="joya-title"
              className="stencil drop text-[clamp(3rem,8vw,6rem)] text-balance [--wdth:68]"
            >
              {t.joya.title}
            </h2>
            {label && (
              <p className="readout mt-5 flex items-center gap-3 text-[0.72rem] text-iron/80">
                <span aria-hidden="true" className="h-px w-10 bg-iron/40" />
                {label}
              </p>
            )}
          </div>
          <p className="max-w-[32rem] text-[1.0625rem] leading-relaxed text-iron/80 lg:col-span-5">{t.joya.intro}</p>
        </div>

        {/* the crate: sleeves standing in a steel box */}
        <div className="joya-crate mt-6 lg:mt-8">
          <div
            ref={strip}
            role="tablist"
            aria-label={t.joya.crate}
            onScroll={follow}
            onKeyDown={(e) => {
              const keys: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: n - 1 };
              if (!(e.key in keys)) return;
              e.preventDefault();
              pick(keys[e.key], true);
            }}
            className="joya-strip relative -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] sm:mx-0 sm:gap-6 [&::-webkit-scrollbar]:hidden"
          >
            {songs.map((s, j) => {
              const on = j === i;
              const k = keyOf(s);
              return (
                <button
                  key={k}
                  ref={(el) => {
                    sleeves.current[j] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`joya-tab-${j}`}
                  aria-selected={on}
                  aria-controls="joya-panel"
                  aria-label={`${nameOf(s.artist)}: «${s.title}»`}
                  tabIndex={on ? 0 : -1}
                  data-playing={(on && isPlaying) || playing === k || undefined}
                  onClick={() => pick(j)}
                  className="joya-sleeve relative cursor-pointer text-left"
                >
                  <span className="joya-lift">
                    <Record song={s} />
                    <span className="joya-cover absolute inset-0 z-[1] overflow-hidden rounded-[3px] bg-forge-3">
                      {s.cover ? (
                        <Image
                          src={s.cover.src}
                          alt={`${t.joya.coverOf} «${s.title}», ${nameOf(s.artist)}`}
                          fill
                          sizes="(max-width: 640px) 62vw, 240px"
                          className="object-cover"
                        />
                      ) : (
                        <span className="plate absolute inset-0 flex flex-col justify-between p-[10%]">
                          <span className="readout text-[0.6rem] text-steel">{nameOf(s.artist)}</span>
                          <span className="stencil text-[clamp(1.6rem,6vw,2.4rem)] leading-[0.86] text-balance text-iron [--wdth:64]">
                            {s.title}
                          </span>
                          <span aria-hidden="true" className="heat-bar block h-1.5 w-1/3 rounded-full" />
                        </span>
                      )}
                    </span>
                    {/* the crate divider with the artist's name */}
                    <span className="joya-tab readout absolute -top-7 left-3 z-[2] flex h-7 items-center rounded-t-[3px] border border-b-0 px-2.5 text-[0.6rem]">
                      {nameOf(s.artist)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          {/* the crate's front wall, stamped like a shop crate */}
          <div aria-hidden="true" className="joya-lip plate flex items-center justify-center">
            <span className="stencil text-[clamp(1.1rem,3vw,1.75rem)] tracking-[0.3em] text-anvil [--wdth:90]">
              Forest Media Récords
            </span>
          </div>
        </div>
        {n > 1 && <p className="readout mt-3 text-center text-[0.62rem] text-steel sm:hidden">{t.joya.dig}</p>}

        {/* the record that's out of the crate */}
        <div role="tabpanel" id="joya-panel" aria-labelledby={`joya-tab-${i}`} className="relative mt-8 border-t border-anvil pt-6 lg:mt-10 lg:pt-8">
          {isPlaying && (
            <span aria-hidden="true" className="absolute inset-x-0 -top-px h-[3px] overflow-hidden" data-heat="white">
              <span
                ref={bar(key)}
                className="heat-bar block h-full w-full origin-left"
                style={{ transform: `scaleX(${forced === "playing" ? 0.42 : 0})` }}
              />
            </span>
          )}
          <div key={key} className="joya-swap grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="min-w-0 lg:col-span-7">
              <p className="readout flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.68rem] text-steel">
                <span className="text-glow">{artist}</span>
                {song.year && <span>{song.year}</span>}
                {song.explicit && (
                  <span className="rounded-[2px] border border-anvil px-1.5 py-0.5 text-[0.58rem]">{t.joya.explicit}</span>
                )}
                {song.sample && (
                  <span className="rounded-[2px] border border-anvil px-1.5 py-0.5 text-[0.58rem]">{t.joya.sample}</span>
                )}
              </p>
              <h3 className="stencil mt-3 text-[clamp(2.5rem,5vw,4.5rem)] break-words text-balance text-iron [--wdth:70]">
                {song.title}
              </h3>
              {song.note && (
                <p className="mt-4 max-w-[36rem] text-[1.0625rem] leading-relaxed text-iron/80">{song.note[lang]}</p>
              )}
            </div>

            <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end">
              <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                {song.clip && (
                  <button
                    type="button"
                    onClick={() => song.clip && toggle(key, song.clip)}
                    aria-pressed={isPlaying}
                    aria-label={`${isPlaying ? t.joya.pause : t.joya.play}: «${song.title}» ${t.joya.of} ${artist}`}
                    className="btn btn-steel"
                  >
                    {isPlaying ? <Pause className="size-4" /> : <Play className="size-4 text-ember" />}
                    <span>{isPlaying ? t.joya.pause : t.joya.play}</span>
                    {isPlaying && (
                      <span aria-hidden="true" className="top-eq flex h-3 items-end gap-[2px]">
                        <span />
                        <span />
                        <span />
                      </span>
                    )}
                  </button>
                )}
                {song.spotify && (
                  <a href={song.spotify} target="_blank" rel="noreferrer" className="btn btn-hot">
                    <Spotify className="size-5" />
                    {t.joya.spotify}
                    <ArrowUpRight className="size-4" />
                  </a>
                )}
                {song.youtube && (
                  <a
                    href={song.youtube}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${t.joya.youtube}: «${song.title}»`}
                    title={t.joya.youtube}
                    className="btn btn-steel size-[3.25rem] px-0"
                  >
                    <YouTube className="size-5 text-ember" />
                  </a>
                )}
              </div>
              {isFailed && (
                <p role="status" className="readout text-[0.66rem] leading-relaxed text-steel lg:text-right">
                  {t.joya.failed}
                </p>
              )}
              {n > 1 && (
                <div className="flex items-center gap-4">
                  <p className="readout text-[0.7rem] text-steel">
                    <span className="text-iron">{pad(i + 1)}</span> / {pad(n)}
                  </p>
                  <div className="flex gap-2">
                    <button type="button" aria-label={t.joya.prev} onClick={() => pick(i - 1)} className="team-step">
                      <ArrowLeft className="size-5" />
                    </button>
                    <button type="button" aria-label={t.joya.next} onClick={() => pick(i + 1)} className="team-step">
                      <ArrowRight className="size-5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
