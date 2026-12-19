/**
 * "Lo nuevo": the latest releases from the roster, newest first.
 *
 * Covers live in `public/releases/` (square WebP, cropped from the Spotify
 * screenshots in `source/releases/`). `href` is the Spotify album link
 * without its tracking parameters. The release date is the "10 Oct" Spotify
 * shows on both singles.
 */
import { artists } from "./artists";

export type Release = {
  slug: string;
  title: string;
  /** Matches `slug` in `data/artists.ts`. */
  artist: { slug: string; name: string };
  kind: "single";
  /** ISO date with offset (midday Bogotá, so the day never slips). Omit when unknown: the date is left out. */
  date?: string;
  cover: { src: string; width: number; height: number; alt: { es: string; en: string } };
  /** The song on Spotify; "" until the team sends it (the buttons then open the lead artist's Spotify profile). */
  spotify: string;
  /** The official video is announced on the hero: "Muy pronto" with no `videoAt`, a live countdown with it. */
  videoSoon?: boolean;
  /** The video's premiere (ISO, Bogotá offset): the hero counts down to it, then reads "Ya disponible". */
  videoAt?: string;
  /** A short silent loop from the video for the hero background (MP4 required; WebM/AV1 optional; `tall`: a 2:3 cut for phones). Without it the hero uses the cover. */
  heroVideo?: { mp4: string; webm?: string; poster: string; tall?: { mp4: string; webm?: string; poster: string } };
  /** The song-first hero (components/SongHero.tsx): loop, cover, title, YouTube and the poll, nothing else. */
  minimal?: boolean;
  /** Visitors can score it from 1 to 10 on that hero, while it leads (app/api/release-vote). */
  poll?: boolean;
  /** The video itself, once it's up; until then "Ver el video oficial" opens the label's YouTube channel. */
  videoUrl?: string;
  /** The label's official song: the hero and the assistant say so. */
  official?: boolean;
  /** Explicit content, shown as an "E" tag next to the title. */
  explicit?: boolean;
};

/**
 * Lentino's Coronao and La Vuelta (10 Oct) were taken out on 2026-11-15; their covers and links
 * still live in `data/trending.ts` and `data/topSongs.ts`.
 * With no releases, "Lo nuevo" hides itself, along with its nav links and hero shortcut.
 */
export const releases: Release[] = [
  {
    // from the team, 2026-12-19. Title as the cover prints it ("(Freestyle)" left off the hero);
    // only YouTube given, so there is no Spotify link. TODO: the release date and Spotify, if any.
    slug: "feliz-navidad",
    title: "Feliz Navidad",
    artist: { slug: "renzo", name: "RS el Italiano" },
    kind: "single",
    minimal: true,
    poll: true,
    videoUrl: "https://www.youtube.com/watch?v=KU_zD5aoj6o",
    // 8.2 s in three clean shots of the video (64.63–67.03, 16.2–19.83 and 11.63–13.77 s), no
    // audio. `tall` is the same edit reframed on him for phones. Original: the git-ignored
    // `marketing/rs-feliz-navidad/`.
    heroVideo: {
      mp4: "/hero/hero-feliz-navidad.mp4",
      webm: "/hero/hero-feliz-navidad.webm",
      poster: "/hero/hero-feliz-navidad-poster.webp",
      tall: {
        mp4: "/hero/hero-feliz-navidad-tall.mp4",
        webm: "/hero/hero-feliz-navidad-tall.webm",
        poster: "/hero/hero-feliz-navidad-tall-poster.webp",
      },
    },
    cover: {
      src: "/releases/feliz-navidad-cover.webp",
      width: 800,
      height: 800,
      alt: {
        es: "Portada de Feliz Navidad (Freestyle), de RS el Italiano: una caricatura suya con gorro navideño y un saco de regalos, junto a seis niños que abren los suyos frente al árbol, con Medellín iluminada en la ventana",
        en: "Feliz Navidad (Freestyle) cover art by RS el Italiano: a cartoon of him in a Santa hat with a sack of presents, beside six kids opening theirs by the tree, with Medellín lit up in the window",
      },
    },
    spotify: "",
  },
  {
    // the label's official song, out on all platforms (team, 2026-11-20). Cover from the team
    // (`source/releases/fmr-portrait.jpg`). TODO: the release date.
    slug: "fmr",
    title: "F.M.R",
    artist: { slug: "lentino", name: "Lentino × RS el Italiano" },
    kind: "single",
    official: true,
    videoSoon: true,
    // premiere set by the team on 2026-11-22: today, 7 PM Colombia (briefly moved to 9 PM, then back)
    videoAt: "2026-11-22T19:00:00-05:00",
    videoUrl: "https://youtu.be/QntWZdZp7Ns",
    // 9.8 s cut from the official video (21.55–31.35 s, cut to cut so the loop reads as one more edit),
    // 1280×720, 30 fps, no audio. Original 4K in the git-ignored `marketing/fmr-video/`.
    heroVideo: {
      mp4: "/hero/hero-fmr-video.mp4",
      webm: "/hero/hero-fmr-video.webm",
      poster: "/hero/hero-fmr-video-poster.webp",
    },
    cover: {
      src: "/releases/fmr-cover.webp",
      width: 1200,
      height: 1200,
      alt: {
        es: "Portada de F.M.R #1, de Lentino y RS el Italiano: el título en letras de metal sobre dos carros negros enfrentados con las luces encendidas, con placas que dicen «We love» y «U Lowkey»",
        en: "F.M.R #1 cover art by Lentino and RS el Italiano: the title in metal letters over two black cars facing each other with their lights on, plates reading “We love” and “U Lowkey”",
      },
    },
    spotify: "https://open.spotify.com/album/791xkc6NhDKhc2LPj03oj6",
  },
];

/** Where "Escuchar en Spotify" goes: the song, or the lead artist's Spotify profile until the song link arrives. */
export const listenUrl = (r: Release) =>
  r.spotify || artists.find((a) => a.slug === r.artist.slug)?.listen.spotify || "";

/**
 * The release that takes over the first screen (its `slug`), below a main event and
 * above the welcome and winner takeovers. "" hands the hero back to the video.
 */
export const heroRelease = "feliz-navidad";
