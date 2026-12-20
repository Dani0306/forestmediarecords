"use client";

import Image from "next/image";
import type { Release } from "@/data/releases";
import { useLang } from "@/lib/i18n";
import { RELEASE_API } from "@/lib/joyaVote";
import { ArrowUpRight, YouTube } from "./icons";
import Poll, { type PollForced } from "./joya/Poll";
import LoopVideo from "./LoopVideo";

/**
 * The song-first hero (`minimal: true` on the release, team, 2026-12-19): a loop of the video, the
 * cover, the title, the link to the whole video and a one-line poll. Nothing else goes here. The
 * copy stands at the left because the artist stands at the right in every shot of the loop; on
 * phones the loop fills the top of the screen and the copy sits under his face.
 */
export default function SongHero({ r, pollForced }: { r: Release; pollForced?: PollForced }) {
  const { t, lang } = useLang();

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-heat="white"
      className="hero-gutter hero-scope relative isolate flex min-h-[100svh] flex-col justify-end overflow-clip"
    >
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 -z-10 h-[72svh] overflow-hidden landscape:h-full left-[max(0px,calc((100vw-1440px)/2))]"
      >
        {r.heroVideo && <LoopVideo {...r.heroVideo} className="hero-zoom absolute inset-0 size-full object-cover object-[50%_50%] landscape:object-[0%_50%]" />}
        {/* dark only where the copy and the nav sit; on wide screens the loop starts at the page's
            left margin, so he keeps his distance from the title */}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-forge)_0%,rgb(11_11_13/0.72)_22%,transparent_48%,transparent_80%,rgb(11_11_13/0.6)_100%)] landscape:bg-[linear-gradient(90deg,var(--color-forge)_0%,rgb(11_11_13/0.86)_32%,rgb(11_11_13/0.3)_52%,transparent_66%),linear-gradient(to_top,rgb(11_11_13/0.85)_0%,transparent_34%,transparent_82%,rgb(11_11_13/0.6)_100%)]" />
      </div>

      <div className="hero-exit px-[var(--g)] pb-6 pt-24 lg:pb-12">
        <div className="w-full max-w-[40rem]">
          <div className="club-in flex items-end gap-4 sm:gap-6">
            {r.cover && (
              <Image
                src={r.cover.src}
                alt={r.cover.alt[lang]}
                width={r.cover.width}
                height={r.cover.height}
                preload
                sizes="(max-width: 639px) 128px, 240px"
                className="w-[clamp(7rem,33vw,8rem)] shrink-0 rounded-[3px] sm:w-[min(15rem,30svh)]"
              />
            )}
            <div className="min-w-0">
              <h1
                id="hero-title"
                className="stencil text-[clamp(2.75rem,13.5vw,3.5rem)] leading-[0.86] text-iron [--wdth:70] sm:text-[clamp(4rem,min(7.5vw,13svh),6.5rem)]"
              >
                {r.title.split(" ").map((w) => (
                  <span key={w} className="block">
                    {w}{" "}
                  </span>
                ))}
              </h1>
              <p className="mt-2 text-[1.0625rem] leading-snug text-iron/90 sm:mt-3 sm:text-[1.25rem]">{r.artist.name}</p>
            </div>
          </div>

          <div className="club-in mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row">
            {r.videoUrl && (
              <a href={r.videoUrl} target="_blank" rel="noreferrer" className="btn btn-hot sm:shrink-0 sm:whitespace-nowrap">
                <YouTube className="size-5" />
                {t.hero.ctaYouTube}
                <ArrowUpRight className="size-4" />
              </a>
            )}
            <a
              href="#demos"
              className="btn btn-steel whitespace-normal px-3 text-center text-[0.9rem] leading-tight tracking-[0.04em] sm:flex-1"
            >
              {t.hero.ctaJoin}
            </a>
          </div>

          {r.poll && (
            <Poll
              line
              week={r.slug}
              title={r.title}
              api={RELEASE_API}
              copy={{ ...t.joya.poll, question: t.hero.songPoll }}
              forced={pollForced}
              className="mt-4 sm:mt-5"
            />
          )}
        </div>
      </div>
    </section>
  );
}
