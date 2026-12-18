"use client";

import Image from "next/image";
import { artists } from "@/data/artists";
import { eventEnd, heatOf, type ForgeEvent } from "@/data/events";
import { eventPhoto } from "@/lib/eventPhoto";
import { icsHref } from "@/lib/ics";
import { formatCountdown, useLang, useNow } from "@/lib/i18n";
import { EVENT_API } from "@/lib/joyaVote";
import { ArrowUpRight, CalendarPlus } from "./icons";
import Poll, { type PollForced } from "./joya/Poll";

const TZ = "America/Bogota";
const dayKey = (ms: number) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(ms);

/** "jueves 17 de diciembre" / "Thursday, December 17", in Medellín time; without the weekday after "Hoy" or "Mañana". */
const longDate = (iso: string, lang: "es" | "en", weekday: boolean) => {
  const s = new Intl.DateTimeFormat(lang === "es" ? "es-CO" : "en-US", {
    timeZone: TZ,
    ...(weekday && { weekday: "long" as const }),
    day: "numeric",
    month: "long",
  }).format(new Date(iso));
  return lang === "es" ? s.replace(",", "") : s;
};
/** "9:00 PM", as the poster prints it. Plain spaces, so the server and every browser agree. */
const clock = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit", hour12: true })
    .format(new Date(iso))
    .replace(/\s/g, " ");

/** The countdown; only this block re-renders each second. At zero it says the party has started. */
function ClubClock({ e }: { e: ForgeEvent }) {
  const { t, lang } = useLang();
  const now = useNow(1000);
  const start = new Date(e.start).getTime();

  if (now !== null && now >= start && now < eventEnd(e)) {
    return (
      <p role="status" className="stencil text-[clamp(3.5rem,9vw,8rem)] text-[var(--h)] [--wdth:72]">
        {t.hero.clubLive}
      </p>
    );
  }

  const cd = now === null ? null : formatCountdown(start - now, lang);
  // in the last 24 hours the days cell goes: a "0" says nothing
  const cells = (["d", "h", "m", "s"] as const)
    .filter((k) => !(k === "d" && cd?.d === "0"))
    .map((k) => ({
      k,
      v: cd?.[k],
      label: Number(cd?.[k]) === 1 ? t.hero.unitsOne[k] : t.hero.units[k],
    }));
  return (
    <div
      role="timer"
      aria-live="off"
      aria-label={cd ? `${t.hero.startsIn} ${cells.filter((c) => c.k !== "s").map((c) => `${Number(c.v)} ${c.label}`).join(", ")}` : t.hero.startsIn}
      className="flex justify-between gap-x-2"
    >
      {cells.map((c) => (
        <div key={c.k}>
          <span className="club-digits readout block overflow-hidden text-[var(--h)]">
            {/* the seconds drop in like a stamp on every tick */}
            <span key={c.k === "s" ? c.v : undefined} className={`inline-block ${c.k === "s" && c.v ? "tick" : ""}`}>
              {c.v ?? "--"}
            </span>
          </span>
          <span className="mt-1 block text-[0.875rem] text-iron/85 lg:mt-2 lg:text-base">{c.label}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * FMR Club's own first screen (`customHero: "fmr-club"` in data/events.ts), made of type
 * and its poster. Before and during the event it counts down; after it (`thanks`, until the event's
 * `thanksUntil`) it thanks everyone who came and asks how it went (a 1-to-10 poll). A hot plate with the name struck across it, a black plate under it with the clock
 * in the same heat, and the poster standing at the right across both (beside the date on phones). The name's size and letter widths in globals.css (`.club-name`) are measured for
 * these two words: another event needs its own numbers.
 */
export default function ClubHero({
  e,
  now: slowNow,
  thanks = false,
  pollForced,
}: {
  e: ForgeEvent;
  now: number | null;
  /** After the event (`thanksUntil`): thank everyone who came and ask how it went, in place of the clock. */
  thanks?: boolean;
  /** Previews a state of the thank-you poll (/preview/club-thanks?poll=…). */
  pollForced?: PollForced;
}) {
  const { t, lang } = useLang();
  // 1s clock so the buttons and the plate change at the very second the countdown hits zero
  const now = useNow(1000) ?? slowNow;
  const heat = thanks ? "cold" : now === null ? "white" : heatOf(e, now);
  const live = heat === "live";
  const start = new Date(e.start).getTime();
  const rel =
    now === null
      ? null
      : dayKey(start) === dayKey(now)
        ? t.hero.today
        : dayKey(start) === dayKey(now + 24 * 3600_000)
          ? t.hero.tomorrow
          : null;
  const date = rel ? `${rel}, ${longDate(e.start, lang, false)}` : longDate(e.start, lang, true);
  const lineup = [...e.artists.map((s) => artists.find((a) => a.slug === s)?.name), ...(e.guests ?? [])].filter(Boolean);
  const photo = eventPhoto(e);
  const address = (e.address ?? e.place)[lang];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-heat={heat}
      className="hero-gutter hero-scope club relative flex min-h-[100svh] flex-col overflow-clip"
    >
      {/* z-10: the poster hangs from this plate and crosses onto the black one */}
      <div className="club-plate relative isolate z-10 flex flex-1 flex-col justify-between gap-4 px-[var(--g)] pb-5 pt-[5.25rem] text-scale">
        <div className="club-fit">
          <h1 id="hero-title" className="club-name stencil" aria-label={e.title[lang]}>
            {e.title[lang].split(" ").map((w) => (
              <span key={w} aria-hidden="true" className="club-word">
                <span>{w}</span>
              </span>
            ))}
          </h1>
        </div>

        <div className="flex justify-between gap-4 sm:gap-8">
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 lg:flex-row lg:flex-wrap lg:items-end lg:gap-x-6 lg:gap-y-3">
            <div className="club-in lg:contents">
              <p className="text-[0.9375rem] font-medium leading-snug sm:text-[1.25rem] lg:basis-full">
                {thanks ? t.hero.clubThanksLead : t.hero.clubLead}
              </p>
              <p className="stencil mt-2 text-[1.5rem] leading-[0.95] [--wdth:76] sm:text-[2.25rem] lg:mt-0 lg:text-[clamp(1.75rem,2.8vw,2.75rem)]">
                {thanks ? (
                  <span className="block max-w-[14ch] lg:max-w-none">{t.hero.clubThanks}</span>
                ) : (
                  <>
                    <span className="block">{date}</span>
                    {/* phones: the venue on its own line, so it never breaks in two */}
                    <span className="block lg:inline">
                      {clock(e.start)}
                      <span className="hidden lg:inline">, </span>
                    </span>
                    <span className="block lg:inline">{e.place[lang].split(" · ")[0]}</span>
                  </>
                )}
              </p>
            </div>
            <ul
              aria-label={t.hero.clubLineup}
              className="club-in stencil grid shrink-0 gap-y-1.5 text-[1.0625rem] leading-none [--wdth:80] sm:gap-y-2 sm:text-[1.5rem] lg:grid-cols-[auto_auto] lg:gap-x-7 lg:gap-y-2.5 lg:text-[clamp(1.0625rem,1.5vw,1.5rem)]"
            >
              {lineup.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
          {photo && e.poster && (
            <div
              className="club-poster relative shrink-0 overflow-hidden rounded-[3px] bg-scale"
              style={{ aspectRatio: `${e.poster.width} / ${e.poster.height}` }}
            >
              <Image src={photo.src} alt={photo.alt[lang]} fill preload sizes="(max-width: 1023px) 50vw, 36vw" className="object-cover" />
            </div>
          )}
        </div>
      </div>

      <div className="club-lower bg-forge px-[var(--g)] pb-6 pt-5">
        <div className="club-in">
          {thanks ? (
            <>
              <p className="text-[1rem] leading-relaxed text-iron/90">{t.hero.clubThanksNote}</p>
              {/* hidden until the store answers that the poll is open (app/api/event-vote) */}
              <Poll
                week={e.id}
                title={e.title[lang]}
                api={EVENT_API}
                copy={t.hero.clubPoll}
                forced={pollForced}
                className="mt-4 border-t border-iron/15 pt-4"
              />
            </>
          ) : (
            <>
              <ClubClock e={e} />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                target="_blank"
                rel="noreferrer"
                className="group mt-3 flex min-h-11 items-center justify-between gap-3 text-[0.9375rem] leading-snug text-iron underline decoration-iron/35 hover:text-white-heat hover:decoration-current lg:justify-start lg:text-base"
              >
                <span>
                  {address}
                  <span className="sr-only">. {t.hero.clubMap}</span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-[var(--h)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </>
          )}
          <div className={`flex flex-col gap-3 lg:flex-row lg:flex-wrap ${thanks ? "mt-4 lg:max-w-[32rem]" : "mt-3"}`}>
            {!live && !thanks && (
              <a href={icsHref(e, lang)} download={`${e.id}.ics`} className="btn btn-hot lg:flex-1 lg:whitespace-nowrap">
                <CalendarPlus className="size-5" />
                {t.agenda.addCal}
              </a>
            )}
            <a
              href="#demos"
              className="btn btn-steel whitespace-normal px-3 text-center text-[0.9rem] leading-tight tracking-[0.04em] sm:text-[1.0625rem] lg:flex-1 lg:whitespace-nowrap"
            >
              {t.hero.ctaJoin}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
