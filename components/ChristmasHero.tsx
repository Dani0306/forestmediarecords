"use client";

import Image from "next/image";
import { greeting } from "@/data/greeting";
import { useLang } from "@/lib/i18n";
import { ArrowUpRight, Spotify } from "./icons";

/**
 * The label's Christmas 2026 first screen, a one-off outside `prompts/hero-design.md` (Daniel,
 * 2026-12-24). The greeting is one block of type from edge to edge with a Santa hat on its first
 * letter; under it Leykan sits on the car from his EP's visualizer, with no frame (the artwork is
 * black, like the page), and the EP's five titles in their own lettering beside him. Each line's size
 * in globals.css (`.xmas-*`) is measured from these exact words: another greeting needs its own.
 */
export default function ChristmasHero() {
  const { t, lang } = useLang();
  const g = greeting;
  const [who, wish, what] = g.lines[lang];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-heat="white"
      data-lang={lang}
      className="xmas hero-gutter hero-scope relative isolate flex min-h-[100svh] flex-col overflow-clip bg-forge"
    >
      <div className="hero-exit flex flex-1 flex-col px-[var(--g)] pb-5 pt-[calc(4rem+var(--hat))] lg:pb-8">
        <div className="xmas-type relative">
          <Image src="/hero/christmas/hat.webp" alt="" width={560} height={g.hatHeight} preload sizes="180px" className="xmas-hat absolute" />
          <h1 id="hero-title" className="stencil text-iron">
            <span className="xmas-who">{who} </span>
            <span className="xmas-wish">{wish} </span>
            <span className="xmas-what">{what}</span>
          </h1>
        </div>

        <div className="xmas-body flex flex-1 flex-col">
          <p className="xmas-in mt-3 max-w-[26rem] text-balance text-[1rem] leading-snug text-iron/90 sm:text-[1.25rem] lg:mt-0 lg:self-end lg:text-pretty lg:text-[1.125rem]">
            {g.message[lang]}
          </p>

          <a
            href={g.image.src}
            target="_blank"
            rel="noreferrer"
            className="xmas-scene relative -mx-[var(--g)] block lg:mx-0"
          >
            <Image
              src="/hero/christmas/leykan-scene.webp"
              alt={g.image.alt[lang]}
              fill
              preload
              sizes="(max-width: 1023px) 100vw, 60vw"
              className="object-contain object-bottom"
            />
            <span className="sr-only"> ({t.hero.posterOpen})</span>
          </a>

          <ol aria-label={g.ep[lang]} className="xmas-tracks">
            {g.tracks.map((s, i) => (
              <li key={s.title}>
                <Image src={`/hero/christmas/track-${i + 1}.webp`} alt={s.title} width={s.width} height={s.height} sizes="220px" className="size-full object-contain" />
              </li>
            ))}
          </ol>

          <div className="xmas-in xmas-actions flex flex-col gap-2.5 sm:max-lg:flex-row">
            <a href={g.spotify} target="_blank" rel="noreferrer" className="btn btn-hot whitespace-nowrap px-4 lg:gap-2 lg:px-2 lg:text-[1rem] lg:tracking-[0.04em]">
              <Spotify className="size-5 shrink-0" />
              {t.hero.releaseListen}
              <ArrowUpRight className="size-4 shrink-0" />
            </a>
            <a href="#demos" className="btn btn-steel text-balance whitespace-normal px-3 text-center text-[0.9rem] leading-tight tracking-[0.04em] sm:max-lg:flex-1">
              {t.hero.ctaJoin}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
