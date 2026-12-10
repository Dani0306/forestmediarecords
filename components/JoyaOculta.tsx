"use client";

import Image from "next/image";
import { artists } from "@/data/artists";
import type { Heat } from "@/data/events";
import { joyaLive, joyaOculta, nextRelease, weekLabel, type JoyaSong, type JoyaWeek } from "@/data/joyaOculta";
import { useLang, useNow } from "@/lib/i18n";
import { usePreviewPlayer } from "@/lib/usePreviewPlayer";
import Poll, { type PollForced } from "./joya/Poll";
import ShareStory, { type ShareForced } from "./joya/ShareStory";
import { ArrowUpRight, Pause, Play, Spotify, YouTube } from "./icons";

const nameOf = (slug: string) => artists.find((a) => a.slug === slug)?.name ?? slug;

/** The record inside the sleeve; its label is the cover. It rises out of the sleeve and turns while playing. */
function Record({ song }: { song: JoyaSong }) {
  return (
    <span aria-hidden="true" className="joya-record absolute inset-[5%] z-0">
      <span className="joya-spin block size-full">
        <span className="record-face relative block size-full rounded-full">
          <span className="absolute inset-[31%] overflow-hidden rounded-full border-[3px] border-scale bg-ember">
            {song.cover ? (
              <Image src={song.cover.src} alt="" fill sizes="160px" className="object-cover" />
            ) : (
              <Image src="/brand/logo-512.webp" alt="" fill sizes="160px" className="scale-90 object-contain" />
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
 * "Cada jueves, una joya nueva": the release rhythm, stamped under the title, with the next
 * Thursday counting down. Its heat is the countdown's: live on the day, white hot from three
 * days out, hot before that.
 */
function Release({ now, week }: { now: number; week: JoyaWeek }) {
  const { t, lang } = useLang();
  const { days, day, date } = nextRelease(now, lang, week);
  const heat: Heat = days === 0 ? "live" : days <= 3 ? "white" : "hot";
  const when = days === 1 ? t.joya.tomorrow : t.joya.inDays.replace("{n}", String(days));
  return (
    <div data-heat={heat} className="mt-6">
      <p className="stencil text-[clamp(1.6rem,3vw,2.35rem)] leading-[0.95] text-iron [--wdth:80]">{t.joya.every}</p>
      <p className="readout mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.7rem] text-iron/85">
        <span aria-hidden="true" className={`heat-bar inline-block h-1.5 w-8 rounded-full ${days === 0 ? "joya-live" : ""}`} />
        {days === 0 ? (
          <span style={{ color: "var(--h)" }}>{t.joya.out}</span>
        ) : (
          <>
            <span>
              {t.joya.next} · {day} {date}
            </span>
            <span className="rounded-[2px] px-1.5 py-0.5 text-scale" style={{ background: "var(--h)" }}>
              {when}
            </span>
          </>
        )}
      </p>
    </div>
  );
}

/**
 * "La joya oculta de esta semana": a song picked by the team from one of our artists, a new
 * one every Thursday. Its sleeve is pulled up out of a steel crate as the section scrolls in,
 * the record rising out of the top; the details sit beside it with a ~30 s preview (our own
 * clip, one player for the whole page), Spotify and YouTube. While it plays the record turns
 * and the rail fills. Hidden while there is no song, and until its release day (00:00
 * Medellín on `from`): the clock is slow (60 s) and starts from the build time, so server and
 * client agree and the song appears on the day without a redeploy. `preview` skips the date
 * and `forced` previews the playing and error states (/preview/joya-oculta).
 */
export default function JoyaOculta({
  week = joyaOculta,
  forced,
  share,
  poll,
  preview = false,
}: {
  week?: JoyaWeek;
  forced?: "playing" | "error";
  /** Previews a state of the Instagram share panel (/preview/joya-oculta?share=…). */
  share?: ShareForced;
  /** Previews a state of the poll (/preview/joya-oculta?poll=…). */
  poll?: PollForced;
  preview?: boolean;
}) {
  const { t, lang } = useLang();
  const { playing, failed, toggle, bar } = usePreviewPlayer();
  const now = useNow(60_000) ?? Number(process.env.BUILD_TIME);

  const song = week.song;
  if (!song || (!preview && !joyaLive(week, now))) return null;

  const key = `joya-${song.artist}-${song.title}`;
  const artist = nameOf(song.artist);
  const isPlaying = forced === "playing" || playing === key;
  const isFailed = forced === "error" || failed === key;
  const label = weekLabel(week, lang);

  return (
    <section id="joya" aria-labelledby="joya-title" className="overflow-clip border-t border-anvil">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 id="joya-title" className="stencil drop text-[clamp(3rem,8vw,6rem)] text-balance [--wdth:68]">
              {t.joya.title}
            </h2>
            {label && (
              <p className="readout mt-5 flex items-center gap-3 text-[0.72rem] text-iron/80">
                <span aria-hidden="true" className="h-px w-10 bg-iron/40" />
                {label}
              </p>
            )}
            <Release now={now} week={week} />
          </div>
          <p className="max-w-[32rem] text-[1.0625rem] leading-relaxed text-iron/80 lg:col-span-5">{t.joya.intro}</p>
        </div>

        <div className="mt-6 grid grid-cols-1 items-end gap-10 lg:mt-4 lg:grid-cols-12 lg:gap-12">
          {/* the record, pulled out of the crate */}
          <div className="joya-stage lg:col-span-5 lg:self-start" data-playing={isPlaying || undefined}>
            <div className="joya-sleeve relative">
              <span className="joya-lift">
                <Record song={song} />
                <span className="joya-cover absolute inset-0 z-[1] overflow-hidden rounded-[3px] bg-forge-3">
                  {song.cover ? (
                    <Image
                      src={song.cover.src}
                      alt={`${t.joya.coverOf} «${song.title}», ${artist}`}
                      fill
                      sizes="(max-width: 1024px) 72vw, 352px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="plate absolute inset-0 flex flex-col justify-between p-[10%]">
                      <span className="readout text-[0.62rem] text-steel">{artist}</span>
                      <span className="stencil text-[clamp(2rem,8vw,3.25rem)] leading-[0.86] text-balance text-iron [--wdth:64]">
                        {song.title}
                      </span>
                      <span aria-hidden="true" className="heat-bar block h-1.5 w-1/3 rounded-full" />
                    </span>
                  )}
                </span>
                {/* the crate divider with the artist's name */}
                <span className="joya-tab readout absolute -top-7 left-3 z-[2] flex h-7 items-center rounded-t-[3px] border border-b-0 px-2.5 text-[0.6rem]">
                  {artist}
                </span>
              </span>
            </div>
            {/* the crate's front wall, stamped like a shop crate */}
            <div aria-hidden="true" className="joya-lip plate flex items-center justify-center">
              <span className="stencil text-[clamp(0.95rem,2.6vw,1.35rem)] tracking-[0.3em] text-anvil [--wdth:90]">
                Forest Media Récords
              </span>
            </div>
          </div>

          {/* the details */}
          <div className="min-w-0 lg:col-span-7 lg:pb-2">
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
            <h3 className="stencil mt-3 text-[clamp(3rem,6vw,5.5rem)] break-words text-balance text-iron [--wdth:68]">
              {song.title}
            </h3>
            {song.note && (
              <p className="mt-5 max-w-[36rem] text-[1.0625rem] leading-relaxed text-iron/80">{song.note[lang]}</p>
            )}

            {/* the rail: anvil at rest, filling with heat while the clip plays */}
            {song.clip && (
              <span aria-hidden="true" className="mt-8 block h-[3px] overflow-hidden rounded-full bg-anvil" data-heat="white">
                {isPlaying && (
                  <span
                    ref={bar(key)}
                    className="heat-bar block h-full w-full origin-left"
                    style={{ transform: `scaleX(${forced === "playing" ? 0.42 : 0})` }}
                  />
                )}
              </span>
            )}

            <div className={song.clip ? "mt-5" : "mt-8"}>
              <ShareStory key={lang} song={song} artist={artist} from={week.from} forced={share}>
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
                {song.youtube &&
                  (song.spotify ? (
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
                  ) : (
                    // not on Spotify: YouTube is the song's one hot button
                    <a href={song.youtube} target="_blank" rel="noreferrer" className="btn btn-hot">
                      <YouTube className="size-5" />
                      {t.joya.youtube}
                      <ArrowUpRight className="size-4" />
                    </a>
                  ))}
              </ShareStory>
            </div>
            {isFailed && (
              <p role="status" className="readout mt-4 text-[0.66rem] leading-relaxed text-steel">
                {t.joya.failed}
              </p>
            )}
            {/* the poll's anchor (forestmediarecords.com/#votar, short link /votar): it stays in place
                while the poll itself waits for the store, so the jump lands on the right spot */}
            <div id="votar" className="scroll-mt-4">
              <Poll week={week.from} title={song.title} forced={poll} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
