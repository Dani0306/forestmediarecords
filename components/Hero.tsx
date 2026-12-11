"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { artists } from "@/data/artists";
import {
  events,
  eventEnd,
  heatOf,
  nextMain,
  nextSecondary,
  type ForgeEvent,
  type Heat,
} from "@/data/events";
import { futurasPromesas as FP } from "@/data/futurasPromesas";
import { heroRelease, listenUrl, releases } from "@/data/releases";
import { welcome } from "@/data/welcome";
import VideoCountdown from "./VideoCountdown";
import {
  castFinalVote,
  ensureFinalPoll,
  getFinalServerSnapshot,
  getFinalSnapshot,
  subscribeFinalPoll,
} from "@/lib/finalVote";
import { participantByName, tiraderas as T, type Participant } from "@/data/tiraderas";
import { hasKick, site } from "@/data/site";
import { formatCOP } from "@/data/studio";
import { eventPhoto } from "@/lib/eventPhoto";
import { icsHref } from "@/lib/ics";
import { formatCountdown, formatDateParts, useLang, useNow } from "@/lib/i18n";
import {
  ArrowDown,
  ArrowUpRight,
  Broadcast,
  CalendarPlus,
  Crown,
  Spotify,
  YouTube,
} from "./icons";

/** The label's YouTube channel: the video hero's second button. */
const youtube = site.socials.find((s) => s.id === "youtube")?.url;

/** The video hero's shortcuts: the actions worth finding in the first screen. Order is priority. */
const QUICK = [
  ...(releases.length > 0 ? [{ href: "#tendencia", id: "music" } as const] : []),
  { href: "#agenda", id: "agenda" },
  { href: "#estudio", id: "studio" },
] as const;

const artistNames = (e: ForgeEvent) =>
  e.artists
    .map((s) => artists.find((a) => a.slug === s)?.name)
    .filter(Boolean) as string[];

/** Where an event's action points: Kick for streams (when connected), else the agenda. */
function EventAction({ e }: { e: ForgeEvent }) {
  const { t } = useLang();
  const cls =
    "readout inline-flex min-h-11 items-center gap-2 text-xs text-ember hover:text-white-heat";
  const url = e.url || (e.type === "stream" && hasKick ? site.kick.url : "");
  return url ? (
    <a href={url} target="_blank" rel="noreferrer" className={cls}>
      {e.type === "stream" ? t.agenda.watch : "Info"}{" "}
      <ArrowUpRight className="size-4" />
    </a>
  ) : (
    <a href="#agenda" className={cls}>
      {t.hero.seeAgenda} <ArrowDown className="size-4" />
    </a>
  );
}

/** Calendar day in Medellín, for "Hoy" / "Mañana". */
const dayKey = (ms: number) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota" }).format(ms);

/** On air: the stamp "En vivo" and one big "Ver en vivo" button to the stream. */
function LiveBlock({ url }: { url: string }) {
  const { t } = useLang();
  return (
    <div className="border-y border-iron/15 py-5">
      <p
        className="stencil flex items-center gap-4 text-[clamp(3.5rem,9vw,8rem)] leading-[0.85] [--wdth:66]"
        style={{ color: "var(--h)" }}
      >
        <span
          aria-hidden="true"
          className="live-dot size-[0.28em] rounded-full"
          style={{ background: "var(--h)" }}
        />
        {t.hero.liveBig}
      </p>
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="btn btn-hot mt-6 min-h-20 w-full justify-center px-8 text-[clamp(1.5rem,3.4vw,2.5rem)] sm:w-auto"
        >
          <Broadcast className="size-[1.2em]" />
          {t.hero.watchLive}
          <ArrowUpRight className="size-[1em]" />
        </a>
      )}
    </div>
  );
}

/** The countdown, big: four measured cells; only this block re-renders each second. At zero it turns into the live block on its own. */
function BigCountdown({ e, url }: { e: ForgeEvent; url: string }) {
  const { t, lang } = useLang();
  const now = useNow(1000);
  if (now !== null && new Date(e.start).getTime() <= now && now < eventEnd(e)) {
    return <LiveBlock url={url} />;
  }
  const cd =
    now === null
      ? null
      : formatCountdown(new Date(e.start).getTime() - now, lang);
  const cells = [
    { v: cd?.d, label: t.hero.units.d },
    { v: cd?.h, label: t.hero.units.h },
    { v: cd?.m, label: t.hero.units.m },
    { v: cd?.s, label: t.hero.units.s, hot: true },
  ];
  return (
    <div>
      <p className="stamp mb-3 text-iron/90">{t.hero.startsIn}</p>
      <div
        role="timer"
        aria-live="off"
        aria-label={
          cd
            ? `${t.hero.startsIn} ${cd.d} ${t.hero.units.d}, ${cd.h} ${t.hero.units.h}, ${cd.m} ${t.hero.units.m}`
            : t.hero.startsIn
        }
        className="grid grid-cols-4 border-y border-iron/15"
      >
        {cells.map((c, i) => (
          <div
            key={c.label}
            className={`flex flex-col gap-2 py-4 sm:py-5 ${i > 0 ? "border-l border-iron/15 pl-3 sm:pl-5" : ""}`}
          >
            <span
              className="readout overflow-hidden text-[clamp(2.6rem,7.2vw,7rem)] leading-[0.9] tracking-normal"
              style={{
                // the heat colour, lifted toward white heat so far-off (dark) states still read
                color: c.hot
                  ? "color-mix(in oklab, var(--h) 55%, var(--color-white-heat))"
                  : "var(--color-iron)",
              }}
            >
              {/* the seconds drop in like a stamp on every tick */}
              <span
                key={c.hot ? c.v : undefined}
                className={`inline-block ${c.hot && c.v ? "tick" : ""}`}
              >
                {c.v ?? "--"}
              </span>
            </span>
            <span className="readout text-[0.58rem] text-steel sm:text-[0.68rem]">
              {c.label}
            </span>
          </div>
        ))}
      </div>
      {/* the heat line under the clock: the event's temperature */}
      <span
        aria-hidden="true"
        className="heat-bar mt-[-1px] block h-[3px] w-full rounded-full"
      />
    </div>
  );
}

/**
 * Event takeover: when a main event is coming, the whole first screen is the event.
 * Its poster (or photo) leads, its own picture glows behind everything, the title
 * is stamped huge and the countdown is the loudest thing on the page.
 */
function EventTakeover({
  e,
  now: slowNow,
  secondary,
}: {
  e: ForgeEvent;
  now: number | null;
  secondary?: ForgeEvent;
}) {
  const { t, lang } = useLang();
  // 1s clock so the buttons switch to "live" at the very second the countdown hits zero
  const now = useNow(1000) ?? slowNow;
  const heat = now === null ? "white" : heatOf(e, now);
  const live = heat === "live";
  const date = formatDateParts(e.start, lang);
  const names = artistNames(e);
  const photo = eventPhoto(e);
  const title = e.title[lang];
  // a trailing edition number ("#3", "4") takes the heat colour
  const split = title.match(/^(.*?)\s+(#?\s?\d{1,2})$/);
  const startMs = new Date(e.start).getTime();
  const rel =
    now === null
      ? null
      : dayKey(startMs) === dayKey(now)
        ? t.hero.today
        : dayKey(startMs) === dayKey(now + 24 * 3600_000)
          ? t.hero.tomorrow
          : null;
  const url = e.url || (e.type === "stream" && hasKick ? site.kick.url : "");
  const ratio = e.poster ? e.poster.width / e.poster.height : 4 / 5;
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-heat={heat}
      className="hero-gutter hero-scope relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* the event's own picture, blown up into a dark glow */}
      {photo && (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image
            src={photo.src}
            alt=""
            fill
            sizes="50vw"
            preload
            className="scale-125 object-cover blur-[70px] brightness-[0.42] saturate-[1.1]"
          />
        </div>
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_55%_at_70%_80%,color-mix(in_oklab,var(--h)_16%,transparent),transparent_70%),linear-gradient(to_bottom,rgb(11_11_13/0.55),transparent_22%,transparent_70%,var(--color-forge))]"
      />

      <div className="grid flex-1 grid-cols-1 items-center gap-6 px-[var(--g)] pb-8 pt-20 lg:grid-cols-12 lg:gap-12 lg:pb-10 lg:pt-28">
        {/* the poster, whole, in its own shape */}
        <div className={`flex justify-center lg:col-span-5 ${e.gallery?.length ? "" : "lg:justify-start"}`}>
          {photo && (
            <div
              className={`takeover-poster ${e.poster && e.posterLead ? "takeover-poster-lead" : ""} relative rounded-[3px] bg-forge-3 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.95)] ${e.gallery?.length ? "takeover-fan isolate" : "overflow-hidden"}`}
              style={
                {
                  "--ratio": ratio,
                  "--lift": photo.lift ?? 0.9,
                  aspectRatio: String(ratio),
                } as React.CSSProperties
              }
            >
              {/* the event's other posters, fanned out behind the lead */}
              {e.gallery?.map((src, i) => (
                <div
                  key={src}
                  aria-hidden="true"
                  className="takeover-fan-card absolute inset-0 z-0 overflow-hidden rounded-[3px] bg-forge-3"
                  style={{ "--i": FAN[i] ?? 0 } as React.CSSProperties}
                >
                  <Image src={src} alt="" fill sizes="(max-width: 1024px) 60vw, 30vw" className="object-cover" />
                </div>
              ))}
              {/* a plain photo is graded on this inner frame: the grade clips, the fan must not */}
              <div className={`absolute inset-0 z-10 overflow-hidden rounded-[3px] ${e.poster ? "" : "iron-photo"}`}>
                <Image
                  src={photo.src}
                  alt={photo.alt[lang]}
                  fill
                  preload
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </div>

        <div className="hero-exit min-w-0 lg:col-span-7">
          <h1
            id="hero-title"
            className="readout flex items-center gap-3 text-[0.7rem] text-iron/90"
          >
            <Image
              src="/brand/logo-512.webp"
              alt=""
              width={28}
              height={28}
              className="size-7"
            />
            <span>
              Forest Media Récords{" "}
              <span className="text-steel">{t.hero.presents}</span>
            </span>
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 lg:mt-6">
            <p className="stamp text-iron">{t.hero.next}</p>
            <span
              className="stamp flex items-center gap-2"
              style={{ color: "var(--h)" }}
            >
              <span
                className={`heat-bar inline-block h-1.5 w-8 rounded-full`}
              />
              {live ? t.hero.liveNow : t.heat[heat]}
            </span>
            {e.sample && (
              <span className="readout rounded-[2px] border border-anvil px-1.5 py-0.5 text-[0.58rem] text-steel">
                {t.agenda.sample}
              </span>
            )}
          </div>

          {/* long titles ("Gran final de Tiraderas · A vs B") step down on phones so the countdown stays on the first screen */}
          <h2
            className={`stencil drop mt-3 text-balance leading-[0.84] text-iron [--wdth:64] ${title.length > 30 ? "text-[2.35rem] sm:text-[clamp(3rem,6.6vw,7.25rem)]" : "text-[clamp(3rem,6.6vw,7.25rem)]"}`}
          >
            {split ? (
              <>
                {split[1]} <span style={{ color: "var(--h)" }}>{split[2]}</span>
              </>
            ) : (
              title
            )}
          </h2>

          <p className="readout mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.72rem] leading-relaxed text-iron/90 sm:text-[0.8rem]">
            {rel && (
              <span
                className="rounded-[2px] px-1.5 py-0.5 text-scale"
                style={{ background: "var(--h)" }}
              >
                {rel}
              </span>
            )}
            <span>
              {date.weekday} {date.day} {date.month} · {date.time}
            </span>
            <span className="text-steel">·</span>
            <span>{e.place[lang]}</span>
            <span className="text-steel">·</span>
            <span className="text-steel">{t.types[e.type]}</span>
            {names.length > 0 && (
              <span className="text-steel">· {names.join(", ")}</span>
            )}
          </p>

          <div className="mt-6 lg:mt-10">
            {live ? <LiveBlock url={url} /> : <BigCountdown e={e} url={url} />}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {url && !live ? (
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-hot"
              >
                <Broadcast className="size-5" />
                {e.type === "stream" ? t.agenda.watch : "Info"}
              </a>
            ) : null}
            {!live && (
              <a
                href={icsHref(e, lang)}
                download={`${e.id}.ics`}
                className={`btn ${url ? "btn-steel" : "btn-hot"}`}
              >
                <CalendarPlus className={`size-5 ${url ? "text-ember" : ""}`} />
                {t.agenda.addCal}
              </a>
            )}
            {/* the label's standing invitation stays on screen whatever the main event is */}
            <a
              href="#demos"
              className="btn btn-steel max-w-full whitespace-normal py-3 text-center leading-tight sm:whitespace-nowrap"
            >
              {t.hero.ctaJoin}
            </a>
            {/* an event with its own section (Futuras Promesas) points there first */}
            {e.id === "futuras-promesas-4" && (
              <a
                href="#futuras-promesas"
                className="readout inline-flex min-h-11 items-center gap-2 px-2 text-xs text-iron hover:text-white-heat"
              >
                {t.hero.lineup} <ArrowDown className="size-4 text-ember" />
              </a>
            )}
            <a
              href="#agenda"
              className="readout inline-flex min-h-11 items-center gap-2 px-2 text-xs text-iron/80 hover:text-white-heat"
            >
              {t.hero.allEvents} <ArrowDown className="size-4 text-ember" />
            </a>
          </div>
        </div>
      </div>
      {secondary && (
        <div className="relative z-10">
          <SecondaryHeat e={secondary} now={now} />
        </div>
      )}
    </section>
  );
}

/**
 * The grand final's takeover ("Cartelera", picked by the team 2026-12-10): no images, only type.
 * The face-off IS the poll: two huge names across a glowing VS, each one a ballot ("Votar").
 * After a vote (or once voting closes at the start) each name shows its share and one bar splits
 * the votes. Then a centred clock (the live block once it starts) and the actions. The poll's
 * state is shared with the Tiraderas section (lib/finalVote.ts).
 */
function FinalTakeover({ e, players }: { e: ForgeEvent; players: [Participant, Participant] }) {
  const { t, lang } = useLang();
  const p = t.tiraderas.final.poll;
  const now = useNow(1000);
  const heat = now === null ? "white" : heatOf(e, now);
  const live = heat === "live";
  const startMs = new Date(e.start).getTime();
  const date = formatDateParts(e.start, lang);
  const rel =
    now === null ? null : dayKey(startMs) === dayKey(now) ? t.hero.today : dayKey(startMs) === dayKey(now + 24 * 3600_000) ? t.hero.tomorrow : null;
  const url = e.url || (e.type === "stream" && hasKick ? site.kick.url : "");
  const cd = formatCountdown(startMs - (now ?? startMs), lang);

  const poll = useSyncExternalStore(subscribeFinalPoll, getFinalSnapshot, getFinalServerSnapshot);
  useEffect(() => {
    void ensureFinalPoll(e.id);
  }, [e.id]);
  const [a, b] = players;
  const idOf = (x: Participant) => x.name.toLowerCase();
  const tally = poll.tally ?? {};
  const total = (tally[idOf(a)] ?? 0) + (tally[idOf(b)] ?? 0);
  const pct = (x: Participant) => (total ? Math.round(((tally[idOf(x)] ?? 0) / total) * 100) : 0);
  const lead = pct(a) === pct(b) ? null : pct(a) > pct(b) ? idOf(a) : idOf(b);
  // once the team names the champion, the hero crowns him: no more voting, no clock
  const champion = T.bracket.champion.toLowerCase();
  const crowned = Boolean(champion);
  const championName = [a, b].find((x) => idOf(x) === champion)?.name ?? T.bracket.champion;
  const results = poll.phase === "results" && total > 0;
  const voting = !crowned && (poll.phase === "vote" || poll.phase === "sending");

  const corner = (x: Participant, right = false) => {
    const id = idOf(x);
    const mine = poll.voted === id;
    const won = crowned && id === champion;
    const lost = crowned && !won;
    const body = (
      <>
        {/* the finalist's picture beside the name (above it on phones, where the corner is narrow) */}
        <span className={`flex w-full flex-col gap-3 sm:items-center sm:gap-5 ${right ? "items-end sm:flex-row-reverse" : "items-start sm:flex-row"}`}>
          {x.photo && (
            <span className="iron-photo relative block aspect-[4/3] w-full shrink-0 overflow-hidden rounded-[2px] sm:aspect-square sm:w-[clamp(5rem,9vw,8.5rem)]">
              <Image src={x.photo.src} alt="" fill sizes="(min-width: 640px) 136px, 40vw" className="object-cover" style={{ objectPosition: "50% 20%" }} />
            </span>
          )}
          <span className="stencil block min-w-0 max-w-full break-words text-[clamp(1.7rem,7.4vw,6.5rem)] leading-[0.82] text-iron [--wdth:62]">
            {x.name}
          </span>
        </span>
        {results ? (
          <span
            className="poll-in readout text-[clamp(1.6rem,4vw,3rem)] leading-none tracking-normal"
            style={{ color: lead === id ? "var(--h)" : "color-mix(in oklab, var(--color-iron) 60%, transparent)" }}
          >
            {pct(x)}%
          </span>
        ) : voting ? (
          <span aria-hidden="true" className="readout inline-flex items-center gap-2 text-[0.66rem] text-glow">
            <span className="block size-3 rounded-full border border-current" style={mine ? { background: "currentColor" } : undefined} />
            {p.cta}
          </span>
        ) : null}
        {won && (
          <span className="readout inline-flex items-center gap-2 rounded-[2px] px-2 py-1 text-[0.66rem] text-scale" style={{ background: "var(--h)" }}>
            <Crown className="size-4" />
            {t.tiraderas.final.champion}
          </span>
        )}
      </>
    );
    const shell = `flex min-w-0 flex-col gap-3 rounded-[3px] border p-3 sm:p-5 ${right ? "items-end text-right" : "items-start text-left"} ${
      mine || won ? "border-[var(--h)]" : "border-anvil"
    } ${lost ? "opacity-45" : ""}`;
    return voting ? (
      <button
        type="button"
        onClick={() => void castFinalVote(e.id, id)}
        disabled={poll.phase === "sending"}
        aria-pressed={mine}
        aria-label={p.vote.replace("{name}", x.name)}
        className={`poll-key cursor-pointer disabled:cursor-default ${shell} ${poll.phase === "sending" && !mine ? "opacity-40" : ""}`}
      >
        {body}
      </button>
    ) : (
      <div className={shell}>{body}</div>
    );
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-heat={heat}
      className="hero-gutter hero-scope relative isolate flex min-h-[100svh] flex-col justify-center px-[var(--g)] pt-24 pb-12"
    >
      {/* the only picture is heat: a bloom under the fight (CSS, no image) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_58%,color-mix(in_oklab,var(--h)_15%,transparent),transparent_72%)]"
      />
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="text-center">
          <h1 id="hero-title" className="stencil drop text-[clamp(2.25rem,5vw,4rem)] leading-[0.9] [--wdth:70]" style={{ color: "var(--h)" }}>
            {t.tiraderas.final.title}
            <span className="sr-only">: {e.title[lang]}</span>
          </h1>
          <p className="readout mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[0.75rem] text-iron/85">
            {crowned ? (
              <span>
                {date.weekday} {date.day} {date.month} · {t.tiraderas.final.done}
              </span>
            ) : null}
            {!crowned && rel && (
              <span className="rounded-[2px] px-1.5 py-0.5 text-scale" style={{ background: "var(--h)" }}>
                {rel}
              </span>
            )}
            {!crowned && !rel && (
              <span>
                {date.weekday} {date.day} {date.month}
              </span>
            )}
            {!crowned && (
              <>
                <span>{date.time}</span>
                <span className="text-steel">·</span>
                <span>Kick</span>
              </>
            )}
          </p>
        </div>

        {/* the face-off, and the poll in it */}
        <div role="group" aria-label={p.heroQuestion} className="mt-8 sm:mt-10">
          <h2 className="stencil text-center text-[clamp(1.6rem,3.4vw,2.5rem)] leading-[0.92] text-iron [--wdth:74]">
            {crowned ? p.heroChampion.replace("{name}", championName) : p.heroQuestion}
          </h2>
          <p className="readout mt-2 text-center text-[0.66rem] text-steel">
            {voting
              ? p.tapHint
              : crowned
                ? results
                  ? `${p.predicted.replace("{pct}", String(pct([a, b].find((x) => idOf(x) === champion) ?? a)))} · ${total === 1 ? p.votesOne : p.votes.replace("{n}", String(total))}`
                  : " "
              : results
                ? [
                    total === 1 ? p.votesOne : p.votes.replace("{n}", String(total)),
                    poll.voted ? `${p.yours}: ${[a, b].find((x) => idOf(x) === poll.voted)?.name}` : "",
                    !poll.open ? p.closed : "",
                  ]
                    .filter(Boolean)
                    .join(" · ")
                : " "}
          </p>
          <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-6">
            {corner(a)}
            <span
              aria-hidden="true"
              className="stencil text-[clamp(1.5rem,5vw,4.5rem)] leading-none text-white-heat [--wdth:62]"
              style={{ textShadow: "0 0 24px var(--h)" }}
            >
              VS
            </span>
            {corner(b, true)}
          </div>
          {results && total > 0 && (
            <div aria-hidden="true" className="poll-in mt-4 flex h-2 gap-[3px]">
              {[a, b].map((x) => (
                <span
                  key={idOf(x)}
                  className="rounded-full"
                  style={{
                    flexGrow: Math.max(tally[idOf(x)] ?? 0, total * 0.02),
                    background: lead === idOf(x) ? "var(--h)" : "color-mix(in oklab, var(--color-iron) 30%, transparent)",
                  }}
                />
              ))}
            </div>
          )}
          {results && <p role="status" className="sr-only">{`${a.name} ${pct(a)}%, ${b.name} ${pct(b)}%`}</p>}
          {(poll.notice === "error" || poll.notice === "limit") && (
            <p role="alert" className="readout mt-3 text-center text-[0.62rem] text-steel">
              {poll.notice === "limit" ? p.limit : p.error}
            </p>
          )}
        </div>

        {/* the clock, centred; the live block once it starts; nothing once the champion is named */}
        <div className={`mx-auto mt-10 max-w-[44rem] sm:mt-12 ${crowned ? "hidden" : ""}`}>
          {live ? (
            <LiveBlock url={url} />
          ) : (
            <div
              role="timer"
              aria-label={`${t.hero.startsIn} ${cd.d} ${t.hero.units.d}, ${cd.h} ${t.hero.units.h}, ${cd.m} ${t.hero.units.m}`}
              className="grid grid-cols-4 border-y border-iron/15 text-center"
            >
              {(
                [
                  [cd.d, t.hero.units.d],
                  [cd.h, t.hero.units.h],
                  [cd.m, t.hero.units.m],
                  [cd.s, t.hero.units.s],
                ] as const
              ).map(([v, u], i) => (
                <div key={u} className={`py-3 sm:py-4 ${i > 0 ? "border-l border-iron/15" : ""}`}>
                  <p
                    className="readout text-[clamp(1.9rem,4.4vw,3.25rem)] leading-none tracking-normal"
                    style={{ color: i === 3 ? "color-mix(in oklab, var(--h) 55%, var(--color-white-heat))" : "var(--color-iron)" }}
                  >
                    <span key={i === 3 ? v : undefined} className={`inline-block ${i === 3 && now !== null ? "tick" : ""}`}>
                      {now === null ? "--" : v}
                    </span>
                  </p>
                  <p className="readout mt-2 text-[0.6rem] text-steel">{u}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {url && (!live || crowned) && (
            <a href={url} target="_blank" rel="noreferrer" className="btn btn-hot">
              <Broadcast className="size-5" />
              {t.agenda.watch}
            </a>
          )}
          {!live && !crowned && (
            <a href={icsHref(e, lang)} download={`${e.id}.ics`} className={`btn ${url ? "btn-steel" : "btn-hot"}`}>
              <CalendarPlus className={`size-5 ${url ? "text-ember" : ""}`} />
              {t.agenda.addCal}
            </a>
          )}
          {/* the label's standing invitation stays on screen whatever the main event is */}
          <a href="#demos" className="btn btn-steel max-w-full whitespace-normal py-3 text-center leading-tight sm:whitespace-nowrap">
            {t.hero.ctaJoin}
          </a>
        </div>
      </div>
    </section>
  );
}

/**
 * The Mundial de Tiraderas champion's hero (from 2026-12-10, the team: the tournament is over and its
 * section is off the page). His print, his name struck huge, the title in heat, his road to it
 * (semi-final and final), the prize, how many called it in the poll, and his Kick channel.
 * Leads the first screen until `grandFinal.championHeroUntil`.
 */
function ChampionTakeover({ champ, rival }: { champ: Participant; rival: Participant }) {
  const { t } = useLang();
  const p = t.tiraderas.final.poll;
  const poll = useSyncExternalStore(subscribeFinalPoll, getFinalSnapshot, getFinalServerSnapshot);
  useEffect(() => {
    if (tiraderasFinal) void ensureFinalPoll(tiraderasFinal.id);
  }, []);
  const tally = poll.tally ?? {};
  const total = Object.values(tally).reduce((x, y) => x + y, 0);
  const called = total ? Math.round(((tally[champ.name.toLowerCase()] ?? 0) / total) * 100) : null;
  const semi = T.grandFinal.beat[champ.name];
  const road = [
    ...(semi ? [{ stage: p.champSemi, text: p.champBeat.replace("{name}", semi) }] : []),
    { stage: p.champFinal, text: p.champBeat.replace("{name}", rival.name) },
    ...(T.prize.amount ? [{ stage: p.champPrize, text: `${formatCOP(T.prize.amount)} COP` }] : []),
  ];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-heat="white"
      className="hero-gutter hero-scope relative isolate flex min-h-[100svh] flex-col justify-center px-[var(--g)] pt-24 pb-12"
    >
      {/* the heat bloom behind the champion (CSS) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(55%_55%_at_30%_55%,color-mix(in_oklab,var(--h)_16%,transparent),transparent_72%)]"
      />
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-8 lg:grid-cols-12 lg:gap-14">
        {/* his print, in full colour, edged in heat */}
        <div className="lg:col-span-5">
          {champ.photo && (
            <div
              className="relative mx-auto aspect-[4/5] w-[min(16rem,62vw)] overflow-hidden rounded-[3px] border border-[var(--h)] sm:w-[min(20rem,60vw)] lg:w-full lg:max-w-[28rem]"
              style={{ boxShadow: "0 30px 80px -30px color-mix(in oklab, var(--h) 60%, transparent)" }}
            >
              <Image
                src={champ.photo.src}
                alt={p.champAlt.replace("{name}", champ.name)}
                fill
                preload
                sizes="(min-width: 1024px) 28rem, 62vw"
                className="object-cover"
                style={{ objectPosition: champ.photo.focus ?? "50% 30%" }}
              />
              <span
                className="readout absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-[2px] px-2 py-1 text-[0.66rem] text-scale"
                style={{ background: "var(--h)" }}
              >
                <Crown className="size-4" />
                {t.tiraderas.final.champion}
              </span>
            </div>
          )}
        </div>

        <div className="text-center lg:col-span-7 lg:text-left">
          <h1 id="hero-title" className="stencil drop break-words text-[clamp(3.5rem,11vw,9rem)] leading-[0.82] text-iron [--wdth:62]">
            {champ.name}
          </h1>
          <p className="stencil mt-3 text-[clamp(1.4rem,3vw,2.4rem)] leading-[0.95] [--wdth:74]" style={{ color: "var(--h)" }}>
            {p.champTitle.replace("{year}", T.year)}
          </p>

          {/* the road to the title */}
          <dl className="mx-auto mt-7 max-w-[30rem] border-t border-iron/15 text-left lg:mx-0 lg:mt-9">
            {road.map((r) => (
              <div key={r.stage} className="flex items-baseline justify-between gap-4 border-b border-iron/15 py-3">
                <dt className="readout text-[0.66rem] text-steel">{r.stage}</dt>
                <dd className="stencil text-right text-[clamp(1.1rem,2vw,1.45rem)] leading-none text-iron [--wdth:80]">{r.text}</dd>
              </div>
            ))}
          </dl>
          {called !== null && (
            <p className="readout mt-3 text-[0.62rem] text-steel">
              {p.predicted.replace("{pct}", String(called))} · {total === 1 ? p.votesOne : p.votes.replace("{n}", String(total))}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a href={champ.url} target="_blank" rel="noreferrer" className="btn btn-hot">
              <Broadcast className="size-5" />
              {p.champChannel}
              <ArrowUpRight className="size-4" />
            </a>
            {/* the label's standing invitation stays on screen whatever leads the hero */}
            <a href="#demos" className="btn btn-steel max-w-full whitespace-normal py-3 text-center leading-tight sm:whitespace-nowrap">
              {t.hero.ctaJoin}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The Tiraderas grand final: once its champion is named, he leads the first screen until `championHeroUntil`. */
const tiraderasFinal = events.find((e) => e.id === T.grandFinal.eventId);
const championOn = (now: number) =>
  Boolean(T.bracket.champion && tiraderasFinal) &&
  now >= new Date(tiraderasFinal!.start).getTime() &&
  now < new Date(T.grandFinal.championHeroUntil).getTime();

/** The Futuras Promesas edition that just ended, and its winner (`data/futurasPromesas.ts`). */
const fpEvent = events.find((e) => e.id === FP.eventId);
const fpWinner = FP.competitors.find((c) => c.name === FP.winner);

/** True from the end of the edition until `winnerHeroUntil`: the winner leads the first screen. */
const winnerOn = (now: number) =>
  Boolean(fpEvent && fpWinner) &&
  now >= eventEnd(fpEvent!) &&
  now < new Date(FP.winnerHeroUntil).getTime();

/**
 * A silent background loop: plays only while on screen and never under reduced motion
 * (then it rests on its poster). The AV1 WebM goes first; Safari and older iPhones take the MP4.
 */
function LoopVideo({ mp4, webm, poster, className }: { mp4: string; webm?: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.05 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} className={className} poster={poster} muted loop playsInline preload="auto" tabIndex={-1}>
      {webm && <source src={webm} type='video/webm; codecs="av01.0.05M.08"' />}
      <source src={mp4} type="video/mp4" />
    </video>
  );
}

/** The release that leads the first screen (`heroRelease` in `data/releases.ts`), if any. */
const spotlight = releases.find((r) => r.slug === heroRelease);

/**
 * Release takeover: the cover is set down like a sleeve, its record slides out and keeps
 * turning, an "Ya disponible" stamp is pressed across it and the title is struck huge.
 * One hot action: listen on Spotify.
 */
function ReleaseTakeover({ now, secondary }: { now: number | null; secondary?: ForgeEvent }) {
  const { t, lang } = useLang();
  const r = spotlight!;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-heat="white"
      className="hero-gutter hero-scope relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* background: a loop from the official video when the release has one, else the cover
          itself (sharp, enlarged from the bottom so only the cars and reflections show) */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        {r.heroVideo ? (
          <LoopVideo
            mp4={r.heroVideo.mp4}
            webm={r.heroVideo.webm}
            poster={r.heroVideo.poster}
            className="hero-zoom absolute inset-0 size-full object-cover brightness-[0.85]"
          />
        ) : (
          <div className="absolute inset-0 origin-bottom scale-[2] [mask-image:linear-gradient(to_bottom,transparent_0%,transparent_30%,black_62%)] lg:scale-[1.22]">
            <Image src={r.cover.src} alt="" fill sizes="100vw" preload className="hero-zoom object-cover object-bottom brightness-[0.6]" />
          </div>
        )}
      </div>
      {/* scrims: the cover needs a heavy one on the copy side (its lettering); the video loop can breathe more */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 ${
          r.heroVideo
            ? "bg-[radial-gradient(70%_55%_at_70%_80%,color-mix(in_oklab,var(--h)_14%,transparent),transparent_70%),linear-gradient(to_bottom,rgb(11_11_13/0.45),rgb(11_11_13/0.25)_30%,rgb(11_11_13/0.7)_62%,var(--color-forge))] lg:bg-[radial-gradient(70%_55%_at_70%_80%,color-mix(in_oklab,var(--h)_14%,transparent),transparent_70%),linear-gradient(90deg,rgb(11_11_13/0.15)_0%,rgb(11_11_13/0.3)_36%,rgb(11_11_13/0.7)_58%,rgb(11_11_13/0.8)_100%),linear-gradient(to_bottom,rgb(11_11_13/0.45),transparent_25%,transparent_70%,var(--color-forge))]"
            : "bg-[radial-gradient(70%_55%_at_70%_80%,color-mix(in_oklab,var(--h)_14%,transparent),transparent_70%),linear-gradient(to_bottom,rgb(11_11_13/0.6),rgb(11_11_13/0.35)_30%,rgb(11_11_13/0.8)_62%,var(--color-forge))] lg:bg-[radial-gradient(70%_55%_at_70%_80%,color-mix(in_oklab,var(--h)_14%,transparent),transparent_70%),linear-gradient(90deg,rgb(11_11_13/0.3)_0%,rgb(11_11_13/0.42)_36%,rgb(11_11_13/0.9)_56%,rgb(11_11_13/0.95)_100%),linear-gradient(to_bottom,rgb(11_11_13/0.5),transparent_25%,transparent_70%,var(--color-forge))]"
        }`}
      />

      <div className="grid flex-1 grid-cols-1 items-center gap-6 px-[var(--g)] pb-8 pt-20 lg:grid-cols-12 lg:gap-12 lg:pb-10 lg:pt-28">
        <div className="flex justify-center lg:col-span-5 lg:justify-start">
          <div className="release-sleeve relative" style={{ "--ratio": 1, aspectRatio: "1" } as React.CSSProperties}>
            {/* the record, sliding out of the sleeve; its label is the cover */}
            <span aria-hidden="true" className="release-vinyl absolute inset-y-[3%] right-0 aspect-square rounded-full">
              <span className="release-groove absolute inset-0 rounded-full" />
              <span className="absolute inset-[34%] overflow-hidden rounded-full border-[3px] border-scale">
                <Image src={r.cover.src} alt="" fill sizes="8rem" className="object-cover object-[50%_22%]" />
              </span>
              <span className="absolute inset-[48.5%] rounded-full bg-scale" />
            </span>
            <div className="win-poster relative size-full">
              <div className="relative size-full overflow-hidden rounded-[3px] border border-anvil shadow-[0_40px_90px_-30px_rgb(0_0_0/0.95)]">
                <Image src={r.cover.src} alt={r.cover.alt[lang]} fill preload sizes="(max-width: 1024px) 80vw, 36vw" className="object-cover" />
              </div>
              <span aria-hidden="true" className="win-stamp stencil pointer-events-none absolute -left-[5%] bottom-[5%] z-10">
                {t.hero.releaseStamp}
              </span>
            </div>
          </div>
        </div>

        <div className="hero-exit min-w-0 lg:col-span-7 lg:pl-[6%]">
          <h1 id="hero-title" className="readout flex items-center gap-3 text-[0.7rem] text-iron/90">
            <Image src="/brand/logo-512.webp" alt="" width={28} height={28} className="size-7" />
            <span>
              Forest Media Récords <span className="text-steel">{t.hero.presents}</span>
            </span>
          </h1>

          <h2 className="win-name stencil drop mt-5 text-[clamp(4rem,9vw,7.5rem)] leading-[0.8] text-iron [--wdth:62] lg:mt-6">
            {r.title}
          </h2>

          {r.videoSoon && <VideoCountdown r={r} />}

          <p className="mt-5 flex items-center gap-3">
            <span aria-hidden="true" className="heat-bar inline-block h-1.5 w-10 shrink-0 rounded-full" />
            <span className="stencil text-[clamp(1.25rem,2.2vw,1.75rem)] leading-none text-white-heat [--wdth:80]">
              {t.hero.releaseOfficial}
            </span>
          </p>
          <p className="readout mt-4 text-[0.72rem] text-iron/90 sm:text-[0.8rem]">
            {r.artist.name} <span className="text-steel">·</span> {t.releases.kinds[r.kind]}
          </p>
          <p className="mt-3 max-w-[34rem] text-[1.0625rem] leading-relaxed text-iron/85">{t.hero.releaseNote}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href={listenUrl(r)} target="_blank" rel="noreferrer" className="btn btn-hot">
              <Spotify className="size-5" />
              {t.hero.releaseListen}
              <ArrowUpRight className="size-4" />
            </a>
            <a href="#demos" className="btn btn-steel max-w-full whitespace-normal py-3 text-center leading-tight sm:whitespace-nowrap">
              {t.hero.ctaJoin}
            </a>
            <a href="#agenda" className="readout inline-flex min-h-11 items-center gap-2 px-2 text-xs text-iron/80 hover:text-white-heat">
              {t.hero.allEvents} <ArrowDown className="size-4 text-ember" />
            </a>
          </div>
        </div>
      </div>
      {secondary && (
        <div className="relative z-10">
          <SecondaryHeat e={secondary} now={now} />
        </div>
      )}
    </section>
  );
}

/** The artist being welcomed (`data/welcome.ts`), and whether the window is open. */
const welcomed = artists.find((a) => a.slug === welcome.artist);
const welcomeOn = (now: number) =>
  Boolean(welcomed) && now >= new Date(welcome.from).getTime() && now < new Date(welcome.until).getTime();

/**
 * Welcome takeover: a new artist's two photos are set down on the bench (the lead print
 * askew with a "Bienvenido" stamp pressed across it, a second print tucked behind), their
 * name is struck huge, and one hot action goes to their music.
 */
function WelcomeTakeover({ now, secondary }: { now: number | null; secondary?: ForgeEvent }) {
  const { t, lang } = useLang();
  const a = welcomed!;
  const [lead, second] = a.photos;
  const ratio = lead.width / lead.height;
  const facts = [a.profile.genres.join(" · "), a.profile.city, a.profile.since].filter(Boolean);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-heat="white"
      className="hero-gutter hero-scope relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src={lead.src} alt="" fill sizes="50vw" preload className="scale-125 object-cover blur-[70px] brightness-[0.42] saturate-[1.1]" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_55%_at_70%_80%,color-mix(in_oklab,var(--h)_16%,transparent),transparent_70%),linear-gradient(to_bottom,rgb(11_11_13/0.55),transparent_22%,transparent_70%,var(--color-forge))]"
      />

      <div className="grid flex-1 grid-cols-1 items-center gap-6 px-[var(--g)] pb-8 pt-20 lg:grid-cols-12 lg:gap-12 lg:pb-10 lg:pt-28">
        <div className="flex justify-center lg:col-span-5">
          <div className="win-poster takeover-poster relative" style={{ "--ratio": ratio, aspectRatio: String(ratio) } as React.CSSProperties}>
            {second && (
              <div
                aria-hidden="true"
                className="welcome-second absolute inset-0 hidden overflow-hidden rounded-[3px] shadow-[0_30px_70px_-30px_rgb(0_0_0/0.95)] sm:block"
              >
                <Image src={second.src} alt="" fill sizes="30vw" className="object-cover brightness-[0.8]" style={{ objectPosition: second.focus }} />
              </div>
            )}
            <div className="relative size-full overflow-hidden rounded-[3px] shadow-[0_40px_90px_-30px_rgb(0_0_0/0.95)]">
              <Image src={lead.src} alt={lead.alt[lang]} fill preload sizes="(max-width: 1024px) 90vw, 40vw" className="object-cover" style={{ objectPosition: lead.focus }} />
            </div>
            <span aria-hidden="true" className="win-stamp stencil pointer-events-none absolute right-[-4%] top-[52%] z-10">
              {t.hero.welcomeStamp}
            </span>
          </div>
        </div>

        <div className="hero-exit min-w-0 lg:col-span-7">
          <h1 id="hero-title" className="readout flex items-center gap-3 text-[0.7rem] text-iron/90">
            <Image src="/brand/logo-512.webp" alt="" width={28} height={28} className="size-7" />
            <span>
              Forest Media Récords <span className="text-steel">{t.hero.presents}</span>
            </span>
          </h1>

          <p className="stamp mt-4 flex items-center gap-2 lg:mt-6" style={{ color: "var(--h)" }}>
            <span className="heat-bar inline-block h-1.5 w-8 rounded-full" />
            {t.hero.welcomeEyebrow}
          </p>

          <h2 className="win-name stencil drop mt-3 text-balance text-[clamp(4rem,11.5vw,11rem)] leading-[0.82] text-iron [--wdth:64]">
            {a.name}
          </h2>

          <p className="readout mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.72rem] leading-relaxed text-iron/90 sm:text-[0.8rem]">
            {facts.map((f, i) => (
              <span key={f} className="contents">
                {i > 0 && <span className="text-steel">·</span>}
                <span>{f}</span>
              </span>
            ))}
          </p>
          <p className="mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed text-iron/85">{t.hero.welcomeNote}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {a.listen.spotify && (
              <a href={a.listen.spotify} target="_blank" rel="noreferrer" className="btn btn-hot">
                {t.hero.welcomeListen}
                <ArrowUpRight className="size-4" />
              </a>
            )}
            <a href="#artistas" className="btn btn-steel max-w-full whitespace-normal py-3 text-center leading-tight sm:whitespace-nowrap">
              {t.hero.welcomeMeet}
            </a>
            <a href="#demos" className="btn btn-steel max-w-full whitespace-normal py-3 text-center leading-tight sm:whitespace-nowrap">
              {t.hero.ctaJoin}
            </a>
            <a href="#agenda" className="readout inline-flex min-h-11 items-center gap-2 px-2 text-xs text-iron/80 hover:text-white-heat">
              {t.hero.allEvents} <ArrowDown className="size-4 text-ember" />
            </a>
          </div>
        </div>
      </div>
      {secondary && (
        <div className="relative z-10">
          <SecondaryHeat e={secondary} now={now} />
        </div>
      )}
    </section>
  );
}

/**
 * Winner takeover: after the showcase, the winner's poster takes the first screen
 * (their own picture glows behind it, their name is stamped huge, a "Ganador"
 * rubber stamp is pressed across the print) until `winnerHeroUntil`.
 */
function WinnerTakeover({ now, secondary }: { now: number | null; secondary?: ForgeEvent }) {
  const { t, lang } = useLang();
  const w = fpWinner!;
  const date = formatDateParts(fpEvent!.start, lang);
  const others = FP.competitors.filter((c) => c.name !== w.name).map((c) => c.name);
  const ratio = w.poster.width / w.poster.height;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-heat="white"
      className="hero-gutter hero-scope relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src={w.poster.src} alt="" fill sizes="50vw" preload className="scale-125 object-cover blur-[70px] brightness-[0.42] saturate-[1.1]" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_55%_at_70%_80%,color-mix(in_oklab,var(--h)_16%,transparent),transparent_70%),linear-gradient(to_bottom,rgb(11_11_13/0.55),transparent_22%,transparent_70%,var(--color-forge))]"
      />

      <div className="grid flex-1 grid-cols-1 items-center gap-6 px-[var(--g)] pb-8 pt-20 lg:grid-cols-12 lg:gap-12 lg:pb-10 lg:pt-28">
        <div className="flex justify-center lg:col-span-5">
          <div className="win-poster takeover-poster relative" style={{ "--ratio": ratio, aspectRatio: String(ratio) } as React.CSSProperties}>
            <div className="relative size-full overflow-hidden rounded-[3px] shadow-[0_40px_90px_-30px_rgb(0_0_0/0.95)]">
              <Image src={w.poster.src} alt={w.poster.alt[lang]} fill preload sizes="(max-width: 1024px) 90vw, 40vw" className="object-cover" />
            </div>
            <span aria-hidden="true" className="win-stamp stencil pointer-events-none absolute right-[-4%] top-[52%] z-10">
              {t.hero.winnerStamp}
            </span>
          </div>
        </div>

        <div className="hero-exit min-w-0 lg:col-span-7">
          <h1 id="hero-title" className="readout flex items-center gap-3 text-[0.7rem] text-iron/90">
            <Image src="/brand/logo-512.webp" alt="" width={28} height={28} className="size-7" />
            <span>
              Forest Media Récords <span className="text-steel">{t.hero.presents}</span>
            </span>
          </h1>

          <p className="stamp mt-4 flex items-center gap-2 lg:mt-6" style={{ color: "var(--h)" }}>
            <span className="heat-bar inline-block h-1.5 w-8 rounded-full" />
            {t.hero.winnerEyebrow}
          </p>

          <h2 className="win-name stencil drop mt-3 text-balance text-[clamp(4rem,11.5vw,11rem)] leading-[0.82] text-iron [--wdth:64]">
            {w.name}
          </h2>

          <p className="readout mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.72rem] leading-relaxed text-iron/90 sm:text-[0.8rem]">
            <span>
              {date.weekday} {date.day} {date.month}
            </span>
            <span className="text-steel">·</span>
            <span>{fpEvent!.place[lang]}</span>
            <span className="text-steel">·</span>
            <span className="text-steel">
              {t.fp.guest}: {FP.guest.name}
            </span>
          </p>
          <p className="mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed text-iron/85">{t.hero.winnerNote}</p>
          <p className="readout mt-4 text-[0.66rem] leading-relaxed text-steel">
            {t.hero.winnerAlso}: <span className="text-iron/80">{others.join(" · ")}</span>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={FP.watchUrl} target="_blank" rel="noreferrer" className="btn btn-hot">
              <YouTube className="size-5" />
              {t.hero.winnerWatch}
            </a>
            <a href="#demos" className="btn btn-steel max-w-full whitespace-normal py-3 text-center leading-tight sm:whitespace-nowrap">
              {t.hero.ctaJoin}
            </a>
            <a href="#futuras-promesas" className="readout inline-flex min-h-11 items-center gap-2 px-2 text-xs text-iron hover:text-white-heat">
              {t.hero.winnerFile} <ArrowDown className="size-4 text-ember" />
            </a>
            <a href="#agenda" className="readout inline-flex min-h-11 items-center gap-2 px-2 text-xs text-iron/80 hover:text-white-heat">
              {t.hero.allEvents} <ArrowDown className="size-4 text-ember" />
            </a>
          </div>
        </div>
      </div>
      {secondary && (
        <div className="relative z-10">
          <SecondaryHeat e={secondary} now={now} />
        </div>
      )}
    </section>
  );
}

/**
 * Secondary event: the soonest `main: false` event, stamped along a heat line
 * at the bottom of the first screen (both hero modes). Absent when there is none.
 */
function SecondaryHeat({ e, now }: { e?: ForgeEvent; now: number | null }) {
  const heat = e && now !== null ? heatOf(e, now) : "embers";
  const live = heat === "live";

  return (
    <section
      aria-labelledby={e ? "secondary-heat" : undefined}
      data-heat={heat}
      className="relative"
    >
      {/* the heat line: cold steel on the left, glowing toward the event */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full"
        style={{
          background:
            "linear-gradient(90deg, rgb(42 45 49 / 0.9) 0%, var(--h2) 45%, var(--h) 85%, color-mix(in oklab, var(--h) 50%, var(--color-white-heat)) 100%)",
          boxShadow:
            "0 4px 14px -4px color-mix(in oklab, var(--h) 70%, transparent)",
        }}
      />
      {e && now !== null && (
        <SecondaryRow e={e} now={now} live={live} heat={heat} />
      )}
    </section>
  );
}

function SecondaryRow({
  e,
  now: initial,
  live,
  heat,
}: {
  e: ForgeEvent;
  now: number;
  live: boolean;
  heat: Heat;
}) {
  const { t, lang } = useLang();
  // the strip ticks on its own 1s clock (the hero's clock only runs every 30s),
  // so only this row re-renders each second
  const now = useNow(1000) ?? initial;
  const cd = formatCountdown(new Date(e.start).getTime() - now, lang);
  const date = formatDateParts(e.start, lang);
  const names = artistNames(e);

  return (
    <div className="bg-forge/90 px-[var(--g)]">
      <div className="flex min-h-20 flex-wrap items-center gap-x-8 gap-y-3 py-4 lg:flex-nowrap">
        <h2
          id="secondary-heat"
          className="stamp flex shrink-0 items-center gap-2 text-iron"
        >
          {t.hero.alsoNext}
          <span style={{ color: "var(--h)" }}>
            · {live ? t.hero.liveNow : t.heat[heat]}
          </span>
        </h2>

        <p className="flex min-w-0 items-baseline gap-4 max-lg:basis-full lg:flex-1">
          <span
            className="stencil shrink-0 text-[2.25rem] leading-none [--wdth:68]"
            style={{ color: "var(--h)" }}
          >
            {date.day} <span className="text-[1.25rem]">{date.month}</span>
          </span>
          <span className="min-w-0">
            <span className="stencil block truncate text-[1.35rem] leading-none text-iron [--wdth:80]">
              {e.title[lang]}
            </span>
            <span className="readout mt-1 block truncate text-[0.62rem] text-steel">
              {t.types[e.type]} · {date.weekday} {date.time} · {e.place[lang]}
              {names.length > 0 && ` · ${names.join(", ")}`}
            </span>
          </span>
        </p>

        {!live && (
          <p
            className="readout flex shrink-0 items-baseline gap-1 text-[1.15rem] tracking-normal text-iron"
            aria-live="off"
          >
            <span className="sr-only">{t.hero.startsIn} </span>
            {cd.d}
            <span className="text-[0.6rem] text-steel">{cd.units.d}</span>
            <span className="ml-1.5">{cd.h}</span>
            <span className="text-[0.6rem] text-steel">{cd.units.h}</span>
            <span className="ml-1.5">{cd.m}</span>
            <span className="text-[0.6rem] text-steel">{cd.units.m}</span>
            <span className="ml-1.5" style={{ color: "var(--h)" }}>
              {cd.s}
            </span>
            <span className="text-[0.6rem] text-steel">{cd.units.s}</span>
          </p>
        )}

        <div className="flex shrink-0 items-center gap-4 lg:ml-auto">
          {e.sample && (
            <span className="readout rounded-[2px] border border-anvil px-1.5 py-0.5 text-[0.58rem] text-steel">
              {t.agenda.sample}
            </span>
          )}
          {/* an event with its own section (the tiraderas final) also points down to it */}
          {e.section && (
            <a href={e.section} className="readout inline-flex min-h-11 items-center gap-2 text-xs text-iron hover:text-white-heat">
              {t.hero.seeSection} <ArrowDown className="size-4 text-ember" />
            </a>
          )}
          <EventAction e={e} />
        </div>
      </div>
    </div>
  );
}

/** Where each gallery print sits in the fan behind the lead (-1 far left, 1 far right); later prints tuck in on top. */
const FAN = [-1, 1, -0.7, 0.55, -0.4];

export default function Hero() {
  const { t } = useLang();
  // which events lead only changes when one starts or ends; a slow clock is enough
  const now = useNow(30_000);
  const video = useRef<HTMLVideoElement>(null);
  // before the clock mounts, use the build time so server and client agree
  const main = nextMain(now ?? Number(process.env.BUILD_TIME));
  // the winner of the last Futuras Promesas leads while no main event is coming
  const clock = now ?? Number(process.env.BUILD_TIME);
  const crowned = !main && championOn(clock);
  const releasing = !main && !crowned && Boolean(spotlight);
  const welcoming = !main && !crowned && !releasing && welcomeOn(clock);
  const winner = !main && !crowned && !releasing && !welcoming && winnerOn(clock);
  const takeover = Boolean(main) || crowned || releasing || welcoming || winner;
  const secondary = nextSecondary(now ?? Number(process.env.BUILD_TIME));

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    // reduced motion: the loop has no controls, so it stays on its poster frame
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // only decode (and re-blur under the glass) while the hero is on screen
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else if (!entry.isIntersecting) v.pause();
      },
      { threshold: 0.05 },
    );
    io.observe(v);
    return () => io.disconnect();
    // re-run when the takeover hands the hero back to the video
  }, [takeover]);

  // a main event takes over the whole first screen; otherwise the artist video leads
  if (main) {
    const pair = main.id === T.grandFinal.eventId ? T.grandFinal.players.map(participantByName) : [];
    if (pair[0] && pair[1]) {
      const champ = pair.find((x) => x && x.name.toLowerCase() === T.bracket.champion.toLowerCase());
      const rival = pair.find((x) => x && x !== champ);
      if (champ && rival) return <ChampionTakeover champ={champ} rival={rival} />;
      return <FinalTakeover e={main} players={[pair[0], pair[1]]} />;
    }
    return <EventTakeover e={main} now={now} secondary={secondary} />;
  }
  if (crowned && tiraderasFinal) {
    const [x, y] = T.grandFinal.players.map(participantByName);
    const champ = [x, y].find((z) => z && z.name.toLowerCase() === T.bracket.champion.toLowerCase());
    const rival = [x, y].find((z) => z && z !== champ);
    if (champ && rival) return <ChampionTakeover champ={champ} rival={rival} />;
    if (x && y) return <FinalTakeover e={tiraderasFinal} players={[x, y]} />;
  }
  if (releasing) return <ReleaseTakeover now={now} secondary={secondary} />;
  if (welcoming) return <WelcomeTakeover now={now} secondary={secondary} />;
  if (winner) return <WinnerTakeover now={now} secondary={secondary} />;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="hero-gutter hero-scope relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* background: artist loop (Leykan x Por Deporte since 2026-11-19; the previous FMR loop is in `source/hero-fmr/`) */}
      <video
        ref={video}
        className="hero-zoom absolute inset-0 size-full object-cover object-[48%_30%] lg:object-[50%_40%]"
        poster="/hero/hero-deporte-poster.webp"
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
      >
        {/* AV1 WebM first (smallest, same look); browsers without AV1 skip it and take
            the H.264 MP4, which older iPhones and Safari need */}
        <source
          src="/hero/hero-deporte.webm"
          type='video/webm; codecs="av01.0.05M.08"'
        />
        <source src="/hero/hero-deporte.mp4" type="video/mp4" />
      </video>
      {/* scrims keep the type legible without hiding the artist */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-forge)_0%,rgb(11_11_13/0.78)_30%,rgb(11_11_13/0.38)_52%,rgb(11_11_13/0.08)_74%,rgb(11_11_13/0.5)_100%)] lg:bg-[linear-gradient(90deg,var(--color-forge)_0%,rgb(11_11_13/0.86)_28%,rgb(11_11_13/0.3)_55%,rgb(11_11_13/0.15)_75%,rgb(11_11_13/0.1)_100%),linear-gradient(to_top,var(--color-forge)_0%,transparent_38%)]"
      />

      <div className="relative z-10 grid flex-1 grid-cols-1 content-end gap-10 px-[var(--g)] pb-10 pt-28 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-12">
        <div className="hero-exit lg:col-span-6 xl:col-span-7">
          {releases.length > 0 && (
            <a
              href="#tendencia"
              className="readout group mb-5 inline-flex min-h-11 max-w-full items-center gap-3 rounded-full border border-iron/25 bg-forge/55 py-1 pl-3 pr-4 text-[0.64rem] text-iron backdrop-blur-sm transition-colors hover:border-ember hover:text-white-heat"
            >
              <span aria-hidden="true" className="live-dot size-2 shrink-0 rounded-full bg-ember" />
              <span className="text-ember">{t.hero.newMusic}</span>
              <span className="truncate">{releases.map((r) => r.title).join(" · ")}</span>
              <ArrowDown className="size-3.5 shrink-0 text-ember transition-transform group-hover:translate-y-0.5" />
            </a>
          )}
          <h1
            id="hero-title"
            className="stencil hot-type cool-in text-[clamp(3.25rem,13vw,6rem)] [--wdth:70] lg:text-[6rem]"
          >
            {t.hero.lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-[34rem] text-[1.0625rem] leading-relaxed text-iron/90 [font-variation-settings:'wdth'_92]">
            {t.hero.lede}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#demos"
              className="btn btn-hot max-w-full whitespace-normal py-3 text-center leading-tight sm:whitespace-nowrap"
            >
              {t.hero.ctaJoin}
            </a>
            {youtube && (
              <a
                href={youtube}
                target="_blank"
                rel="noreferrer"
                className="btn btn-steel"
              >
                <YouTube className="size-5 text-ember" />
                {t.hero.ctaYouTube}
              </a>
            )}
          </div>
        </div>
      </div>
      {/* shortcuts: one hairline strip, text only, so the loop stays the picture */}
      <nav
        aria-label={t.hero.quick.label}
        className="relative z-10 border-t border-iron/15"
      >
        <ul className="flex snap-x overflow-x-auto px-[var(--g)] [scrollbar-width:none] md:grid md:grid-cols-4 md:overflow-visible">
          {QUICK.map((q, i) => (
            <li
              key={q.id}
              className={`shrink-0 snap-start max-md:w-[min(62vw,15rem)] ${i > 0 ? "border-l border-iron/10 pl-4 md:pl-6" : ""} ${i < QUICK.length - 1 ? "pr-4" : ""}`}
            >
              <a
                href={q.href}
                className="group flex min-h-16 items-center justify-between gap-3 py-3"
              >
                <span className="min-w-0">
                  <span className="readout block text-[0.58rem] text-steel">
                    {t.hero.quick[q.id].tag}
                  </span>
                  <span className="stencil mt-1 block truncate text-[1.15rem] leading-none text-iron transition-colors [--wdth:80] group-hover:text-white-heat">
                    {t.hero.quick[q.id].title}
                  </span>
                </span>
                <ArrowDown className="size-4 shrink-0 text-ember transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {/* {secondary && (
        <div className="relative z-10">
          <SecondaryHeat e={secondary} now={now} />
        </div>
      )} */}
    </section>
  );
}
