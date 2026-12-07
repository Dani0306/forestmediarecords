import { cantina } from "./cantina";
import { listenUrl, releases } from "./releases";

// the official song's release entry: the trending card reuses its cover text and Spotify link
const FMR = releases.find((r) => r.slug === "fmr")!;

/**
 * "En tendencia": the latest productions and projects, hottest first.
 * Order is rank: the first item takes the big slot. Keep it to the 10 newest (team, 2026-12-06):
 * when you add one at the top, delete the last.
 *
 * Media is a short loop (4–8 s, muted WebM ~1280×720, plus a poster frame
 * that is also the blurred glass under the details) or a still image.
 * Put new files in `public/trending/`. Videos play on hover (desktop) or
 * while centred on screen (touch), never under reduced motion.
 *
 * `sample: true` marks MOCK-UP items (titles written from what the media
 * shows); the UI tags them "Ejemplo". Replace with the real projects.
 */
export type TrendKind =
  | "video"
  | "music"
  | "studio"
  | "photo"
  | "kick"
  | "live"
  | "event";

export type TrendMedia =
  | {
      kind: "video";
      /** WebM loop (Chrome, Android, desktop). */
      src: string;
      /** H.264 MP4 copy: iPhones (Safari) play this one. */
      mp4?: string;
      poster: string;
      width: number;
      height: number;
    }
  | {
      kind: "image";
      src: string;
      width: number;
      height: number;
      lift?: number;
    };

export type Trend = {
  id: string;
  kind: TrendKind;
  title: { es: string; en: string };
  /** One line under the title: who, or what it is. */
  meta: { es: string; en: string };
  media: TrendMedia;
  alt: { es: string; en: string };
  /** CSS object-position for the crop, e.g. "50% 20%". */
  focus?: string;
  href?: string;
  sample?: boolean;
};

// the winner card goes to the winner's own Instagram (same link as `winnerUrl` in data/kick.ts)
const FP3_WINNER = "https://www.instagram.com/el2ble_b/";

export const trending: Trend[] = [
  // the official F.M.R video (premiered 2026-11-22): number 1. Same 9.8 s silent loop as the
  // release hero (cut from the video), so a visitor who saw the hero downloads nothing new.
  {
    id: "fmr-video-oficial",
    kind: "video",
    title: { es: "F.M.R · Video oficial", en: "F.M.R · Official video" },
    meta: {
      es: "Lentino × RS el Italiano · Ya disponible en YouTube",
      en: "Lentino × RS el Italiano · Out now on YouTube",
    },
    media: {
      kind: "video",
      src: FMR.heroVideo?.webm ?? "/hero/hero-fmr-video.webm",
      mp4: FMR.heroVideo?.mp4 ?? "/hero/hero-fmr-video.mp4",
      poster: FMR.heroVideo?.poster ?? "/hero/hero-fmr-video-poster.webp",
      width: 1280,
      height: 720,
    },
    alt: {
      es: "Escenas del video oficial de «F.M.R» en tono verde azulado: Lentino y RS el Italiano en un balcón, un pasillo, el estudio, una azotea sobre Medellín de noche y un parqueadero",
      en: "Scenes from the official “F.M.R” video in a teal grade: Lentino and RS el Italiano on a balcony, in a hallway, in the studio, on a rooftop over Medellín at night and in a parking garage",
    },
    focus: "50% 40%",
    href: FMR.videoUrl,
  },
  // "F.M.R", the label's official song (2026-11-20), same cover and link as the hero
  {
    id: "fmr-oficial",
    kind: "music",
    title: { es: "F.M.R", en: "F.M.R" },
    meta: {
      es: "Lentino × RS el Italiano · Canción oficial · Ya disponible",
      en: "Lentino × RS el Italiano · Official song · Out now",
    },
    media: { kind: "image", src: "/releases/fmr-cover.webp", width: 1200, height: 1200 },
    alt: FMR.cover.alt,
    focus: "50% 35%",
    href: listenUrl(FMR),
  },
  // Leykan's new song "Por Deporte" (2026-11-19), the same silent loop as the video hero
  {
    id: "por-deporte",
    kind: "video",
    title: { es: "Por Deporte", en: "Por Deporte" },
    meta: {
      es: "Leykan · Nueva canción",
      en: "Leykan · New song",
    },
    media: {
      kind: "video",
      src: "/trending/por-deporte.webm",
      mp4: "/trending/por-deporte.mp4",
      poster: "/trending/por-deporte.webp",
      width: 1280,
      height: 672,
    },
    alt: {
      es: "Leykan de perfil en blanco y negro, con gorra hacia atrás y la mano en el rostro, sobre el título «F.M.R × Por Deporte»",
      en: "Leykan in profile in black and white, cap on backwards and a hand on his face, under the title “F.M.R × Por Deporte”",
    },
    focus: "60% 35%",
  },
  // La Cantina de Trianiss (data/cantina.ts): it was on 2026-11-27. Number 2 while it was
  // coming up; number 4 since its own section came off the page (2026-11-29, team's request).
  // The card goes to the Kick channel.
  {
    id: "cantina-de-trianiss",
    kind: "event",
    title: { es: "La Cantina de Trianiss", en: "La Cantina de Trianiss" },
    meta: {
      es: "Fue el 27 de noviembre · Kick",
      en: "27 November · Streamed on Kick",
    },
    media: { kind: "image", src: cantina.picture.src, width: cantina.picture.width, height: cantina.picture.height },
    alt: cantina.picture.alt,
    focus: "50% 36%",
    href: cantina.channel,
  },
  // Leykan joins (2026-11-14); photo from the team (2026-11-15)
  {
    id: "leykan-llega",
    kind: "studio",
    title: {
      es: "Leykan llega a Forest Media Récords",
      en: "Leykan joins Forest Media Récords",
    },
    meta: {
      es: "Cantante de trap · Cali",
      en: "Trap singer · Cali",
    },
    media: { kind: "image", src: "/artists/leykan/leykan-2.avif", width: 1400, height: 2100 },
    alt: {
      es: "Leykan con gorra blanca, gafas y pañoleta, haciendo un gesto con la mano frente a la cámara, de noche",
      en: "Leykan in a white cap, sunglasses and a bandana, making a hand sign toward the camera at night",
    },
    focus: "50% 25%",
    href: "#artistas",
  },
  // Lentino's new singles (2026-10-10) lead; "Lo nuevo" (data/releases.ts) was emptied on 2026-11-15
  {
    id: "coronao",
    kind: "music",
    title: { es: "Coronao", en: "Coronao" },
    meta: {
      es: "Lentino · Nuevo sencillo",
      en: "Lentino · New single",
    },
    media: { kind: "image", src: "/releases/coronao-cover.webp", width: 736, height: 736 },
    alt: {
      es: "Portada de Coronao: Lentino con una corona dorada sobre su nombre, frente a una ciudad de noche, con fajos de billetes y monedas",
      en: "Coronao cover art: Lentino under a golden crown over the title, in front of a city at night, with stacks of cash and coins",
    },
    focus: "50% 50%",
    href: "https://open.spotify.com/album/3LZ7e2bQOGNzNAcOou2R4L",
  },
  // the "FMR" teaser (new song) leads
  {
    id: "fmr-avance",
    kind: "video",
    title: {
      es: "Avance de «FMR»",
      en: "“FMR” teaser",
    },
    meta: {
      es: "Nueva canción · Forest Media Récords",
      en: "New song · Forest Media Récords",
    },
    media: {
      kind: "video",
      src: "/trending/fmr.webm",
      mp4: "/trending/fmr.mp4",
      poster: "/trending/fmr.webp",
      width: 1280,
      height: 720,
    },
    alt: {
      es: "Un artista con gorra negra y camiseta sin mangas se mueve frente a la cámara en un parqueadero de noche, en el avance de «FMR»",
      en: "An artist in a black cap and sleeveless shirt moves in front of the camera in a parking garage at night, in the “FMR” teaser",
    },
    focus: "50% 35%",
  },
  // behind the scenes of the "FMR" shoot (2026-10-23): a portrait phone clip, so the card crops it
  {
    id: "fmr-bts",
    kind: "video",
    title: {
      es: "Detrás de cámaras de «FMR»",
      en: "Behind the scenes of “FMR”",
    },
    meta: {
      es: "RS el Italiano y Lentino · Forest Media Récords",
      en: "RS el Italiano and Lentino · Forest Media Récords",
    },
    media: {
      kind: "video",
      src: "/trending/bts-fmr.webm",
      mp4: "/trending/bts-fmr.mp4",
      poster: "/trending/bts-fmr.webp",
      width: 464,
      height: 832,
    },
    alt: {
      es: "Dos artistas en un parqueadero mojado de noche durante la grabación de «FMR»: uno rapea con la mano en la cabeza y el otro mira con gorra negra",
      en: "Two artists in a wet parking garage at night during the “FMR” shoot: one raps with a hand on his head, the other watches in a black cap",
    },
    focus: "50% 24%",
  },
  // the second single sits right behind the video cards
  {
    id: "la-vuelta",
    kind: "music",
    title: { es: "La Vuelta", en: "La Vuelta" },
    meta: {
      es: "Lentino · Nuevo sencillo",
      en: "Lentino · New single",
    },
    media: { kind: "image", src: "/releases/lavuelta-cover.webp", width: 736, height: 736 },
    alt: {
      es: "Portada de La Vuelta: Lentino sentado junto a una mujer en un muro con Medellín y el metrocable al atardecer detrás",
      en: "La Vuelta cover art: Lentino seated beside a woman on a wall, with Medellín and the cable car at sunset behind them",
    },
    focus: "50% 40%",
    href: "https://open.spotify.com/album/3ws3s3R0QX9qb5ZpiCylkZ",
  },
  // Futuras Promesas #3 (2026-10-07), the latest edition, follows the new-song teaser
  {
    id: "futuras-promesas-3-ganador",
    kind: "kick",
    title: {
      es: "2BLE B gana Futuras Promesas #3",
      en: "2BLE B wins Futuras Promesas #3",
    },
    meta: {
      es: "Barranquilla · El talento también es del Caribe",
      en: "Barranquilla · Talent is from the Caribbean too",
    },
    media: {
      kind: "image",
      src: "/futuras-promesas/ft3-ganador.avif",
      width: 1254,
      height: 1254,
    },
    alt: {
      es: "Afiche del ganador de Futuras Promesas #3: 2BLE B, de Barranquilla, frente al malecón de noche",
      en: "Futuras Promesas #3 winner poster: 2BLE B from Barranquilla, in front of the riverfront at night",
    },
    focus: "50% 30%",
    href: FP3_WINNER,
  },
];
