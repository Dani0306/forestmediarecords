"use client";

import Image from "next/image";
import { useRef } from "react";
import { artists } from "@/data/artists";
import type { Heat } from "@/data/events";
import { topSongs, type TopSide, type TopSong } from "@/data/topSongs";
import { useLang } from "@/lib/i18n";
import { usePreviewPlayer } from "@/lib/usePreviewPlayer";
import { ArrowUpRight, Pause, Play, Spotify, YouTube } from "./icons";

const SLOTS = 3;
/** Rank is temperature, as in Trending: the most played burns hottest. */
const HEAT: Heat[] = ["white", "hot", "warm"];

type Player = {
  playing: string | null;
  toggle: (key: string, song: TopSong) => void;
  bar: (key: string) => (el: HTMLElement | null) => void;
};

/**
 * Covers lean toward the pointer (mouse only, never under reduced motion).
 * The transform is written straight to the element: no re-render, no inherited variables.
 */
function useTilt(max = 8) {
  const ref = useRef<HTMLDivElement>(null);
  const handlers = {
    onPointerMove: (e: React.PointerEvent) => {
      const el = ref.current;
      if (!el || e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(1000px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;
    },
    onPointerLeave: () => {
      if (ref.current) ref.current.style.transform = "";
    },
  };
  return [ref, handlers] as const;
}

/** The artwork, or, with none yet, the title printed on a steel plate in the rank's heat. */
function CoverArt({ song, artist, rank, sizes }: { song?: TopSong; artist: string; rank: number; sizes: string }) {
  const { t } = useLang();
  if (song?.cover) {
    return <Image src={song.cover.src} alt={`${t.top.coverOf} ${song.title}, ${artist}`} fill sizes={sizes} className="object-cover" />;
  }
  return (
    <div className={`plate absolute inset-0 flex flex-col justify-between p-[9%] ${song ? "" : "top-empty"}`}>
      <span className="readout text-[0.62rem] text-steel">
        {String(rank + 1).padStart(2, "0")} · {artist}
      </span>
      <span
        className={`stencil text-balance leading-[0.84] [--wdth:64] ${song ? "text-iron" : "text-steel"} ${rank === 0 ? "text-[clamp(2.5rem,6vw,5.5rem)]" : "text-[clamp(1.4rem,2.4vw,2.2rem)]"}`}
      >
        {song?.title ?? t.top.tbd}
      </span>
      <span aria-hidden="true" className="heat-bar block h-1.5 w-1/3 rounded-full" />
    </div>
  );
}

/** The record behind a sleeve; its label is the cover. Spins slowly on hover, at 33⅓ while playing. */
function Record({ song, mirror }: { song?: TopSong; mirror: boolean }) {
  return (
    <div aria-hidden="true" className={`top-record absolute inset-[4%] ${mirror ? "top-record-left" : ""}`}>
      <div className="top-spin-slow size-full">
        <div className="top-spin size-full">
          <div className="record-face relative size-full rounded-full">
            <span className="absolute inset-[31%] overflow-hidden rounded-full border-[3px] border-scale bg-ember">
              {song?.cover ? (
                <Image src={song.cover.src} alt="" fill sizes="160px" className="object-cover" />
              ) : (
                <Image src="/brand/logo-512.webp" alt="" fill sizes="160px" className="scale-90 object-contain" />
              )}
            </span>
            <span className="absolute left-1/2 top-1/2 size-[3%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-forge" />
          </div>
        </div>
      </div>
      <span className="record-sheen absolute inset-0 rounded-full" />
    </div>
  );
}

/** Three bars that dance while a preview plays. */
function Eq() {
  return (
    <span aria-hidden="true" className="top-eq flex h-3 items-end gap-[2px]">
      <span />
      <span />
      <span />
    </span>
  );
}

/** Per-song actions: preview (only with a clip), Spotify, YouTube. Number one gets the hot plate. */
function Actions({ song, id, player, lead }: { song: TopSong; id: string; player: Player; lead?: boolean }) {
  const { t } = useLang();
  const playing = player.playing === id;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {lead && song.spotify && (
        <a href={song.spotify} target="_blank" rel="noreferrer" className="btn btn-hot">
          <Spotify className="size-5" />
          {t.top.spotify}
          <ArrowUpRight className="size-4" />
        </a>
      )}
      {song.preview && (
        <button
          type="button"
          onClick={() => player.toggle(id, song)}
          aria-pressed={playing}
          aria-label={`${playing ? t.top.pause : t.top.preview}: ${song.title}`}
          title={playing ? t.top.pause : t.top.preview}
          className={`btn btn-steel ${lead ? "px-4" : "size-11 min-h-11 px-0"}`}
        >
          {playing ? <Pause className="size-4" /> : <Play className="size-4 text-ember" />}
          {lead && <span>{playing ? t.top.pause : t.top.preview}</span>}
        </button>
      )}
      {!lead && song.spotify && (
        <a
          href={song.spotify}
          target="_blank"
          rel="noreferrer"
          aria-label={`${t.top.spotify}: ${song.title}`}
          title={t.top.spotify}
          className="btn btn-steel size-11 min-h-11 px-0"
        >
          <Spotify className="size-5 text-ember" />
        </a>
      )}
      {song.youtube && (
        <a
          href={song.youtube}
          target="_blank"
          rel="noreferrer"
          aria-label={`${t.top.youtube}: ${song.title}`}
          title={t.top.youtube}
          className="btn btn-steel size-11 min-h-11 px-0"
        >
          <YouTube className="size-5 text-ember" />
        </a>
      )}
    </div>
  );
}

/** Plays, year, explicit and sample tags, on one mono line. */
function Meta({ song, big }: { song: TopSong; big?: boolean }) {
  const { t } = useLang();
  return (
    <p className={`readout flex flex-wrap items-baseline gap-x-4 gap-y-1 text-steel ${big ? "text-[0.7rem]" : "text-[0.62rem]"}`}>
      {song.plays && (
        <span>
          <span className={`tracking-normal ${big ? "text-[1.6rem]" : "text-[1rem] text-iron"}`} style={big ? { color: "var(--h)" } : undefined}>
            {song.plays}
          </span>{" "}
          {t.top.plays}
        </span>
      )}
      {song.year && <span>{song.year}</span>}
      {song.explicit && (
        <span aria-label={t.releases.explicit} title={t.releases.explicit} className="grid size-4 place-items-center self-center rounded-[2px] bg-iron/70 text-[0.55rem] leading-none text-forge">
          E
        </span>
      )}
      {song.sample && <span className="self-center rounded-[2px] border border-anvil px-1.5 py-0.5 text-[0.56rem]">{t.agenda.sample}</span>}
    </p>
  );
}

/** A small cover for the rows; with no song yet, a dashed empty slot. */
function Thumb({ song, artist }: { song?: TopSong; artist: string }) {
  const { t } = useLang();
  if (song?.cover) {
    return (
      <span className="relative block size-14 shrink-0 overflow-hidden rounded-[3px] bg-forge-3 ring-1 ring-iron/10">
        <Image src={song.cover.src} alt={`${t.top.coverOf} ${song.title}, ${artist}`} fill sizes="56px" className="object-cover" />
      </span>
    );
  }
  return <span aria-hidden="true" className="top-empty block size-14 shrink-0 rounded-[3px]" />;
}

/** Number one: the sleeve with its record peeking out (it turns while playing), then the song;
 *  side by side only when the chart is wide enough (container query), stacked otherwise. */
function Lead({ song, artist, id, player }: { song?: TopSong; artist: string; id: string; player: Player }) {
  const { t } = useLang();
  const [tilt, tiltHandlers] = useTilt(9);
  const playing = player.playing === id;

  return (
    <article data-heat={HEAT[0]} data-playing={playing || undefined} className="top-card relative flex flex-col gap-6 @[34rem]:flex-row @[34rem]:items-end">
      <div className="top-sleeve-wrap group relative w-[min(62%,13rem)] shrink-0 @[34rem]:mr-[3.25rem]" {...tiltHandlers}>
        <Record song={song} mirror={false} />
        <div ref={tilt} className="top-sleeve relative z-10 aspect-square overflow-hidden rounded-[3px] bg-forge-3">
          <CoverArt song={song} artist={artist} rank={0} sizes="(max-width: 640px) 62vw, 13rem" />
          {playing && (
            <span className="readout absolute left-2 top-2 flex items-center gap-2 rounded-[2px] bg-forge/85 px-2 py-1 text-[0.58rem] text-white-heat">
              <Eq />
              {t.top.nowPlaying}
            </span>
          )}
        </div>
      </div>

      <div className="relative z-10 min-w-0 flex-1">
        <p className="readout flex items-center gap-3 text-[0.64rem] text-iron">
          <span aria-hidden="true" className="heat-bar inline-block h-1.5 w-8 rounded-full" />
          {t.top.number} 1
        </p>
        <h4 className="stencil mt-2 text-balance text-[clamp(2.25rem,3.4vw,3.25rem)] leading-[0.86] text-iron [--wdth:64]">
          {song?.title ?? t.top.tbd}
        </h4>
        {song && (
          <>
            <div className="mt-3">
              <Meta song={song} big />
            </div>
            <div className="mt-4">
              <Actions song={song} id={id} player={player} lead />
            </div>
          </>
        )}
        {playing && (
          <span aria-hidden="true" className="mt-4 block h-[3px] overflow-hidden rounded-full bg-iron/10">
            <span ref={player.bar(id)} className="heat-bar block h-full w-full origin-left" style={{ transform: "scaleX(0)" }} />
          </span>
        )}
      </div>
    </article>
  );
}

/** Numbers two and three: one tight row each, the number in its heat colour. */
function Row({ song, artist, rank, id, player }: { song?: TopSong; artist: string; rank: number; id: string; player: Player }) {
  const { t } = useLang();
  const playing = player.playing === id;

  return (
    <li
      data-heat={song ? HEAT[rank] : "cold"}
      data-playing={playing || undefined}
      className="top-card relative flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-iron/15 py-4"
    >
      <span className="stencil w-8 text-[2rem] leading-none [--wdth:64]" style={{ color: song ? "var(--h)" : undefined }}>
        <span className="sr-only">{t.top.number} </span>
        {rank + 1}
      </span>
      <Thumb song={song} artist={artist} />
      <div className="min-w-0 flex-[1_1_7rem]">
        <h4 className={`stencil text-balance text-[clamp(1.35rem,2vw,1.75rem)] leading-[0.95] [--wdth:72] ${song ? "text-iron" : "text-steel"}`}>
          {song?.title ?? t.top.tbd}
        </h4>
        {song && (
          <div className="mt-1.5">
            <Meta song={song} />
          </div>
        )}
      </div>
      {song && <Actions song={song} id={id} player={player} />}
      {playing && (
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 block h-[2px] overflow-hidden rounded-full bg-iron/10">
          <span ref={player.bar(id)} className="heat-bar block h-full w-full origin-left" style={{ transform: "scaleX(0)" }} />
        </span>
      )}
    </li>
  );
}

/** One artist's chart: the name, number one with its sleeve, then two and three as rows, lit by the number one's cover. */
function Chart({ side, index, player }: { side: TopSide; index: number; player: Player }) {
  const { t } = useLang();
  const a = artists.find((x) => x.slug === side.artist);
  const name = a?.name ?? side.artist;
  const lead = side.songs[0];

  return (
    <div
      role="group"
      aria-labelledby={`top-${side.artist}`}
      className="top-band drop @container relative isolate overflow-hidden rounded-[3px] border border-anvil p-5 sm:p-7"
    >
      {/* the number one's cover, blown up into the chart's light */}
      {lead?.cover && (
        <div aria-hidden="true" className="top-glow absolute inset-0 -z-10">
          <Image src={lead.cover.src} alt="" fill sizes="40vw" className="scale-125 object-cover blur-[70px] brightness-[0.32] saturate-[1.2]" />
        </div>
      )}

      <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-iron/15 pb-4">
        <h3 id={`top-${side.artist}`} className="stencil text-[clamp(2.5rem,4.4vw,3.75rem)] leading-[0.84] text-iron [--wdth:64]">
          {name}
        </h3>
        {a?.listen.spotify && (
          <a
            href={a.listen.spotify}
            target="_blank"
            rel="noreferrer"
            className="readout inline-flex min-h-11 items-center gap-2 text-[0.64rem] text-iron underline decoration-iron/30 underline-offset-4 hover:text-white-heat hover:decoration-ember"
          >
            <Spotify className="size-4 text-ember" />
            {t.top.more} {name}
            <ArrowUpRight className="size-3.5" />
          </a>
        )}
      </header>

      <div className="pt-6">
        <Lead song={lead} artist={name} id={`${index}-0`} player={player} />
      </div>
      <ol className="mt-6" start={2}>
        {Array.from({ length: SLOTS - 1 }, (_, i) => (
          <Row key={i} song={side.songs[i + 1]} artist={name} rank={i + 1} id={`${index}-${i + 1}`} player={player} />
        ))}
      </ol>
    </div>
  );
}

/** The artist's most played songs, in rank order, under their stage in the roster. Nothing for artists without songs. */
export function SongStrip({ artist }: { artist: string }) {
  const { t } = useLang();
  const { playing, toggle, bar } = usePreviewPlayer();
  const songs = topSongs.find((s) => s.artist === artist)?.songs ?? [];
  if (songs.length === 0) return null;
  const name = artists.find((a) => a.slug === artist)?.name ?? artist;
  const player: Player = { playing, toggle: (key, song) => song.preview && toggle(key, song.preview), bar };

  return (
    <div className="mt-8">
      <h4 className="stencil text-[1.5rem] leading-none text-iron [--wdth:78]">{t.top.title}</h4>
      <ol className="mt-4 grid grid-cols-1 border-b border-iron/15 lg:grid-cols-3 lg:gap-x-8">
        {songs.slice(0, SLOTS).map((song, i) => (
          <Row key={song.title} song={song} artist={name} rank={i} id={`${artist}-${i}`} player={player} />
        ))}
      </ol>
    </div>
  );
}

/** Lo más escuchado: each artist's three most played songs, as compact charts side by side (three across on wide screens when there are three artists). */
export default function TopSongs({ sides = topSongs }: { sides?: TopSide[] }) {
  const { t } = useLang();
  // one player for every preview on the page (shared with "La joya oculta")
  const { playing, toggle, bar } = usePreviewPlayer();

  if (!sides.some((s) => s.songs.length > 0)) return null;

  const player: Player = {
    playing,
    toggle: (key, song) => {
      if (song.preview) toggle(key, song.preview);
    },
    bar,
  };

  return (
    <section id="mas-escuchadas" aria-labelledby="top-title" className="relative overflow-clip border-t border-anvil">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="top-title" className="stencil drop text-[clamp(3.25rem,10vw,6rem)] [--wdth:66] lg:col-span-7">
            {t.top.title}
          </h2>
          <p className="max-w-[34rem] text-[1.0625rem] leading-relaxed text-iron/80 lg:col-span-5">{t.top.intro}</p>
        </div>

        <div className={`mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2 ${sides.length === 3 ? "xl:grid-cols-3 lg:[&>*:last-child]:col-span-2 xl:[&>*:last-child]:col-span-1" : ""}`}>
          {sides.map((s, i) => (
            <Chart key={s.artist} side={s} index={i} player={player} />
          ))}
        </div>
      </div>
    </section>
  );
}
