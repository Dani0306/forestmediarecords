"use client";

import Image from "next/image";
import { eventEnd, type ForgeEvent } from "@/data/events";
import type { Release } from "@/data/releases";
import { icsHref } from "@/lib/ics";
import { useLang, useNow } from "@/lib/i18n";
import { RELEASE_API } from "@/lib/joyaVote";
import { ArrowUpRight, Broadcast, CalendarPlus, YouTube } from "./icons";
import Poll, { type PollForced } from "./joya/Poll";
import LoopVideo from "./LoopVideo";
import RsvpLine, { type RsvpForced } from "./RsvpLine";

type Media = {
  video?: Release["heroVideo"];
  photo?: { src: string; tall: string };
};
type Cover = { src: string; width: number; height: number; alt: string; href?: string };

const BG = "hero-zoom absolute inset-0 size-full object-cover object-[50%_50%] landscape:object-[0%_50%]";
const TALL = "(max-width: 1023px) and (orientation: portrait)";

/**
 * The default first screen (`prompts/hero-design.md`, Daniel, 2026-12-19): the artist moving (or
 * still) at the right, and at the left, resting at the bottom, the cover, the title, one or two short
 * lines, one hot button, the join button and one line to answer (a poll, an RSVP). Nothing else goes
 * here. A release (`SongHero`) and an event (`EventHero`) fill the same places.
 */
function Layout({
  media,
  cover,
  title,
  lines,
  primary,
  answer,
}: {
  media: Media;
  cover?: Cover;
  title: string;
  lines: string[];
  primary?: React.ReactNode;
  answer?: React.ReactNode;
}) {
  const { t } = useLang();
  // a portrait poster stands as tall as a square cover would, in its own shape
  const portrait = cover ? cover.height > cover.width : false;
  const size = portrait
    ? "h-[clamp(7rem,33vw,8rem)] w-auto sm:h-[min(15rem,30svh)]"
    : "w-[clamp(7rem,33vw,8rem)] sm:w-[min(15rem,30svh)]";
  const art = cover && (
    <Image
      src={cover.src}
      alt={cover.alt}
      width={cover.width}
      height={cover.height}
      preload
      sizes="(max-width: 639px) 128px, 240px"
      className={`${size} shrink-0 rounded-[3px]`}
    />
  );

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
        {media.video ? (
          <LoopVideo {...media.video} className={BG} />
        ) : (
          media.photo && (
            <picture>
              <source media={TALL} srcSet={media.photo.tall} />
              <img src={media.photo.src} alt="" fetchPriority="high" className={BG} />
            </picture>
          )
        )}
        {/* dark only where the copy and the nav sit; on wide screens the background starts at the
            page's left margin, so the artist keeps their distance from the title */}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-forge)_0%,rgb(11_11_13/0.72)_22%,transparent_48%,transparent_80%,rgb(11_11_13/0.6)_100%)] landscape:bg-[linear-gradient(90deg,var(--color-forge)_0%,rgb(11_11_13/0.86)_32%,rgb(11_11_13/0.3)_52%,transparent_66%),linear-gradient(to_top,rgb(11_11_13/0.85)_0%,transparent_34%,transparent_82%,rgb(11_11_13/0.6)_100%)]" />
      </div>

      <div className="hero-exit px-[var(--g)] pb-6 pt-24 lg:pb-12">
        <div className="w-full max-w-[40rem]">
          <div className="club-in flex items-end gap-4 sm:gap-6">
            {art &&
              (cover?.href ? (
                <a href={cover.href} target="_blank" rel="noreferrer" className="shrink-0 rounded-[3px]">
                  {art}
                  <span className="sr-only"> ({t.hero.posterOpen})</span>
                </a>
              ) : (
                art
              ))}
            <div className="min-w-0">
              <h1
                id="hero-title"
                className="stencil text-[clamp(2.75rem,13.5vw,3.5rem)] leading-[0.86] text-iron [--wdth:70] sm:text-[clamp(4rem,min(7.5vw,13svh),6.5rem)]"
              >
                {title.split(" ").map((w) => (
                  <span key={w} className="block">
                    {w}{" "}
                  </span>
                ))}
              </h1>
              {lines.map((l, i) => (
                <p
                  key={l}
                  className={`leading-snug ${i === 0 ? "mt-2 text-[1.0625rem] text-iron/90 sm:mt-3 sm:text-[1.25rem]" : "mt-1 text-[0.9375rem] text-iron/80 sm:text-[1.0625rem]"}`}
                >
                  {l}
                </p>
              ))}
            </div>
          </div>

          <div className="club-in mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row">
            {primary}
            <a
              href="#demos"
              className="btn btn-steel whitespace-normal px-3 text-center text-[0.9rem] leading-tight tracking-[0.04em] sm:flex-1"
            >
              {t.hero.ctaJoin}
            </a>
          </div>

          {answer}
        </div>
      </div>
    </section>
  );
}

const HOT = "btn btn-hot sm:shrink-0 sm:whitespace-nowrap";

/** A release that leads (`heroRelease` in data/releases.ts): its loop, cover, YouTube and the 1-to-10 poll. */
export default function SongHero({ r, pollForced }: { r: Release; pollForced?: PollForced }) {
  const { t, lang } = useLang();
  return (
    <Layout
      media={{ video: r.heroVideo }}
      cover={r.cover && { ...r.cover, alt: r.cover.alt[lang] }}
      title={r.title}
      lines={[r.artist.name]}
      primary={
        r.videoUrl && (
          <a href={r.videoUrl} target="_blank" rel="noreferrer" className={HOT}>
            <YouTube className="size-5" />
            {t.hero.ctaYouTube}
            <ArrowUpRight className="size-4" />
          </a>
        )
      }
      answer={
        r.poll && (
          <Poll
            line
            week={r.slug}
            title={r.title}
            api={RELEASE_API}
            copy={{ ...t.joya.poll, question: t.hero.songPoll }}
            forced={pollForced}
            className="mt-4 sm:mt-5"
          />
        )
      }
    />
  );
}

const TZ = "America/Bogota";
const dayKey = (ms: number) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(ms);

/**
 * A main event with a `heroPhoto` or `heroVideo` (data/events.ts): its poster in the cover's place,
 * its tagline and "Mañana · 8:00 PM · place" under the title, the link or "Agregar al calendario",
 * and the RSVP until it starts ("Ya empezó" while it's on).
 */
export function EventHero({ e, rsvpForced }: { e: ForgeEvent; rsvpForced?: RsvpForced }) {
  const { t, lang } = useLang();
  const now = useNow(30_000);
  const start = new Date(e.start).getTime();
  const live = now !== null && now >= start && now < eventEnd(e);
  const rel =
    now === null ? null : dayKey(start) === dayKey(now) ? t.hero.today : dayKey(start) === dayKey(now + 864e5) ? t.hero.tomorrow : null;
  const day =
    rel ??
    new Intl.DateTimeFormat(lang === "es" ? "es-CO" : "en-US", { timeZone: TZ, weekday: "long", day: "numeric", month: "long" })
      .format(start)
      .replace(/^\w/, (c) => c.toUpperCase());
  // "8:00 PM", as posters print it; plain spaces so the server and every browser agree
  const time = new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit", hour12: true }).format(start).replace(/\s/g, " ");
  const when = [day, time, e.place[lang].replace(" · ", ", ")].join(" · ");
  const url = e.url;

  return (
    <Layout
      media={{ video: e.heroVideo, photo: e.heroPhoto }}
      cover={e.image && e.poster ? { src: e.image, ...e.poster, alt: (e.imageAlt ?? e.title)[lang], href: e.image } : undefined}
      title={e.title[lang]}
      lines={[...(e.tagline ? [e.tagline[lang]] : []), when]}
      primary={
        url ? (
          <a href={url} target="_blank" rel="noreferrer" className={HOT}>
            <Broadcast className="size-5" />
            {e.type === "stream" ? t.agenda.watch : "Info"}
            <ArrowUpRight className="size-4" />
          </a>
        ) : (
          !live && (
            <a href={icsHref(e, lang)} download={`${e.id}.ics`} className={HOT}>
              <CalendarPlus className="size-5" />
              {t.agenda.addCal}
            </a>
          )
        )
      }
      answer={
        live ? (
          <p role="status" data-heat="live" className="stencil mt-4 flex min-h-[4.75rem] items-center gap-3 text-[2.5rem] leading-none [--wdth:72] sm:mt-5" style={{ color: "var(--h)" }}>
            <span aria-hidden="true" className="live-dot size-3 rounded-full" style={{ background: "var(--h)" }} />
            {t.hero.clubLive}
          </p>
        ) : (
          e.rsvp && <RsvpLine e={e} forced={rsvpForced} className="mt-4 sm:mt-5" />
        )
      }
    />
  );
}
