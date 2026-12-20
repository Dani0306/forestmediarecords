"use client";

import Image from "next/image";
import { artists } from "@/data/artists";
import type { Heat } from "@/data/events";
import { topSongs, type TopSong } from "@/data/topSongs";
import { useLang } from "@/lib/i18n";
import { usePreviewPlayer } from "@/lib/usePreviewPlayer";
import { Pause, Play, Spotify, YouTube } from "./icons";

const SLOTS = 3;
/** Rank is temperature: the most played burns hottest. */
const HEAT: Heat[] = ["white", "hot", "warm"];

type Player = {
  playing: string | null;
  toggle: (key: string, song: TopSong) => void;
  bar: (key: string) => (el: HTMLElement | null) => void;
};

/** Per-song actions, as icons: preview (only with a clip), Spotify, YouTube. */
function Actions({ song, id, player }: { song: TopSong; id: string; player: Player }) {
  const { t } = useLang();
  const playing = player.playing === id;
  const links = [
    { url: song.spotify, label: t.top.spotify, Icon: Spotify },
    { url: song.youtube, label: t.top.youtube, Icon: YouTube },
  ];
  return (
    <div className="flex flex-wrap items-center gap-2">
      {song.preview && (
        <button
          type="button"
          onClick={() => player.toggle(id, song)}
          aria-pressed={playing}
          aria-label={`${playing ? t.top.pause : t.top.preview}: ${song.title}`}
          title={playing ? t.top.pause : t.top.preview}
          className="btn btn-steel size-11 min-h-11 px-0"
        >
          {playing ? <Pause className="size-4" /> : <Play className="size-4 text-ember" />}
        </button>
      )}
      {links.map(
        ({ url, label, Icon }) =>
          url && (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${label}: ${song.title}`}
              title={label}
              className="btn btn-steel size-11 min-h-11 px-0"
            >
              <Icon className="size-5 text-ember" />
            </a>
          ),
      )}
    </div>
  );
}

/** Plays, year, explicit and sample tags, on one mono line. */
function Meta({ song }: { song: TopSong }) {
  const { t } = useLang();
  if (!song.plays && !song.year && !song.explicit && !song.sample) return null;
  return (
    <p className="readout mt-1.5 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[0.62rem] text-steel">
      {song.plays && (
        <span>
          <span className="text-[1rem] tracking-normal text-iron">{song.plays}</span> {t.top.plays}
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

/** One song: its rank in its heat colour, the cover, the title and where to hear it. */
function Row({ song, artist, rank, id, player }: { song: TopSong; artist: string; rank: number; id: string; player: Player }) {
  const { t } = useLang();
  const playing = player.playing === id;

  return (
    <li
      data-heat={HEAT[rank]}
      className="top-card relative flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-iron/15 py-4"
    >
      <span className="stencil w-8 text-[2rem] leading-none text-[var(--h)] [--wdth:64]">
        <span className="sr-only">{t.top.number} </span>
        {rank + 1}
      </span>
      {song.cover && (
        <span className="relative block size-14 shrink-0 overflow-hidden rounded-[3px] bg-forge-3 ring-1 ring-iron/10">
          <Image src={song.cover.src} alt={`${t.top.coverOf} ${song.title}, ${artist}`} fill sizes="56px" className="object-cover" />
        </span>
      )}
      <div className="min-w-0 flex-[1_1_7rem]">
        <p className="stencil text-balance text-[clamp(1.35rem,2vw,1.75rem)] leading-[0.95] text-iron [--wdth:72]">{song.title}</p>
        <Meta song={song} />
      </div>
      <Actions song={song} id={id} player={player} />
      {playing && (
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 block h-[2px] overflow-hidden rounded-full bg-iron/10">
          <span ref={player.bar(id)} className="heat-bar block h-full w-full origin-left" style={{ transform: "scaleX(0)" }} />
        </span>
      )}
    </li>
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
