/**
 * PICTURES: the files named here left `public/` on 2026-12-19 because the page shows none of them.
 * Restore them from git (before that date) before putting any of this back on the page.
 *
 * NOT ON THE SITE since 2026-12-19 (no permanent Kick content). Kept as the record of past editions.
 *
 * Kick showcase content. Everything here is taken from the official
 * posters (public/kick/, public/trending/); only facts printed on them.
 * Add the next edition at the TOP of `editions`: the first one leads the Kick section.
 * Exception: the Mundial de Tiraderas lead uses the champion's photo (no printed winner poster).
 */
export type KickPoster = {
  src: string;
  width: number;
  height: number;
  label: { es: string; en: string };
  alt: { es: string; en: string };
};

export type KickEdition = {
  id: string;
  name: string; // series name
  edition: string; // e.g. "#2"
  format: { es: string; en: string };
  /** Date and time as printed on the poster. */
  when?: { es: string; en: string };
  winner?: string;
  /** The winner's own profile, linked from their name (Instagram unless `winnerKind` says otherwise). */
  winnerUrl?: string;
  /** Which icon the winner link carries. Default "instagram". */
  winnerKind?: "instagram" | "kick";
  /** Where the winner is from, when the poster says. */
  winnerFrom?: string;
  motto?: { es: string; en: string };
  /** What happened, in a short paragraph, once the event is over. Only facts the team gave. */
  summary?: { es: string; en: string };
  /** A guest invited for this edition (e.g. the guest judge), as the poster prints it. */
  guest?: { name: string; role: { es: string; en: string } };
  /** Competitors' names; empty when the poster doesn't print them. */
  lineup: string[];
  /** Line-up size when some names are still unannounced: the rest show as "por revelar". */
  slots?: number;
  /** Cities represented, when the poster shows them instead of names. */
  cities?: string[];
  posters: KickPoster[]; // first = lead poster
};

export const editions: KickEdition[] = [
  // the latest Kick event since 2026-12-11 (team): the whole tournament, summed up; facts from data/tiraderas.ts
  {
    id: "mundial-tiraderas",
    name: "Mundial de Tiraderas",
    edition: "2026",
    format: { es: "Torneo de tiraderas en Kick", en: "Tiraderas tournament on Kick" },
    when: { es: "Gran final · 10 de diciembre", en: "Grand final · December 10" },
    winner: "soyjosema",
    winnerUrl: "https://kick.com/soyjosema",
    winnerKind: "kick",
    summary: {
      es: "Seis streamers se enfrentaron en tiraderas en Kick, con LeoLugoLive como anfitrión y Jaycol, Trianiss y LeoLugoLive en el jurado, que calificó letra, ritmo y creatividad. Tras el sorteo, el face off y dos rondas de duelos, soyjosema le ganó a Pablomeji4 y Coptero a Cuartiz en las semifinales. En la gran final del jueves 10 de diciembre, soyjosema le ganó a Coptero y se coronó campeón del Mundial de Tiraderas 2026.",
      en: "Six streamers faced off in tiraderas (diss tracks) on Kick, hosted by LeoLugoLive, with Jaycol, Trianiss and LeoLugoLive on the panel scoring lyrics, rhythm and creativity. After the draw, the face off and two rounds of duels, soyjosema beat Pablomeji4 and Coptero beat Cuartiz in the semifinals. In the grand final on Thursday 10 December, soyjosema beat Coptero and was crowned 2026 Mundial de Tiraderas champion.",
    },
    lineup: ["soyjosema", "Coptero", "Cuartiz", "Pablomeji4", "Cang5", "Emvy_29"],
    posters: [
      {
        src: "/tiraderas/participants/soyjosema.avif",
        width: 1200,
        height: 1600,
        label: { es: "Campeón", en: "Champion" },
        alt: {
          es: "soyjosema, campeón del Mundial de Tiraderas 2026, sentado en el puesto del conductor de un carro con la puerta abierta, con el pulgar arriba.",
          en: "soyjosema, 2026 Mundial de Tiraderas champion, sitting in the driver's seat of a car with the door open, giving a thumbs up.",
        },
      },
      {
        src: "/tiraderas/final-story-v4.webp",
        width: 1080,
        height: 1920,
        label: { es: "Gran final", en: "Grand final" },
        alt: {
          es: "Afiche oficial de la gran final del Mundial de Tiraderas: soyjosema contra Coptero (una nutria con gorra y capota), jueves 10 de diciembre, 9:00 PM, Kick, todos los canales.",
          en: "Official Mundial de Tiraderas grand final poster: soyjosema vs Coptero (an otter in a cap and hood), Thursday 10 December, 9:00 PM, Kick, all channels.",
        },
      },
    ],
  },
  // Futuras Promesas 4 (data/futurasPromesas.ts has the full announcement); its case board shows only while it leads
  {
    id: "futuras-promesas-4",
    name: "Futuras Promesas",
    edition: "#4",
    format: { es: "Sesión de streaming en Kick", en: "Streaming session on Kick" },
    when: { es: "7 de noviembre · 9:00 PM", en: "November 7 · 9:00 PM" },
    winner: "Leykan",
    guest: { name: "Lowkey", role: { es: "Jurado invitado", en: "Guest judge" } },
    lineup: ["Colmaill", "Leykan", "Tyan4", "2BLE B", "Septu RG"],
    slots: 5,
    posters: [
      {
        src: "/futuras-promesas/ft4-leykan.webp",
        width: 738,
        height: 1107,
        label: { es: "Ganador", en: "Winner" },
        alt: {
          es: "Afiche de Futuras Promesas 4 con Leykan, el ganador, con gorra y gafas; 7 de noviembre, 9 PM, kick.com/leolugolive.",
          en: "Futuras Promesas 4 poster with Leykan, the winner, in a cap and glasses; November 7, 9 PM, kick.com/leolugolive.",
        },
      },
      {
        src: "/futuras-promesas/ft4-lowkey-jurado.webp",
        width: 1024,
        height: 1536,
        label: { es: "Jurado invitado", en: "Guest judge" },
        alt: {
          es: "Afiche de Futuras Promesas 4: Lowkey, jurado invitado; 7 de noviembre, 9 PM, kick.com/leolugolive.",
          en: "Futuras Promesas 4 poster: Lowkey, guest judge; November 7, 9 PM, kick.com/leolugolive.",
        },
      },
      {
        src: "/futuras-promesas/ft4-colmaill.webp",
        width: 738,
        height: 1107,
        label: { es: "Line-up", en: "Line-up" },
        alt: {
          es: "Afiche de Futuras Promesas 4 con Colmaill; 7 de noviembre, 9 PM, kick.com/leolugolive.",
          en: "Futuras Promesas 4 poster with Colmaill; November 7, 9 PM, kick.com/leolugolive.",
        },
      },
    ],
  },
  {
    id: "futuras-promesas-3",
    name: "Futuras Promesas",
    edition: "#3",
    format: { es: "Sesión de streaming en Kick", en: "Streaming session on Kick" },
    when: { es: "7 de octubre · 9:00 PM", en: "October 7 · 9:00 PM" },
    winner: "2BLE B",
    winnerUrl: "https://www.instagram.com/el2ble_b/",
    winnerFrom: "Barranquilla",
    motto: { es: "El talento también es del Caribe", en: "Talent is from the Caribbean too" },
    lineup: [], // TODO: competitors' names (not printed on the poster)
    cities: ["Medellín", "Bogotá", "Barranquilla"],
    posters: [
      {
        src: "/futuras-promesas/ft3-ganador.avif",
        width: 1254,
        height: 1254,
        label: { es: "Ganador", en: "Winner" },
        alt: {
          es: "Afiche del ganador de Futuras Promesas #3: 2BLE B, de Barranquilla, con gafas oscuras frente al malecón de noche. Forest Media Récords presenta.",
          en: "Futuras Promesas #3 winner poster: 2BLE B from Barranquilla, in dark glasses in front of the riverfront at night. Presented by Forest Media Récords.",
        },
      },
      {
        src: "/futuras-promesas/ft3-poster.avif",
        width: 1254,
        height: 1254,
        label: { es: "Line-up", en: "Line-up" },
        alt: {
          es: "Afiche de Futuras Promesas #3 con los artistas de Medellín, Bogotá y Barranquilla; 7 de octubre, 9:00 PM en kick.com/leolugolive.",
          en: "Futuras Promesas #3 poster with the artists from Medellín, Bogotá and Barranquilla; October 7, 9:00 PM on kick.com/leolugolive.",
        },
      },
    ],
  },
  {
    id: "futuras-promesas-2",
    name: "Futuras Promesas",
    edition: "#2",
    format: { es: "Sesión de streaming en Kick", en: "Streaming session on Kick" },
    winner: "Jhanky",
    winnerUrl: "https://www.instagram.com/jhanky.10/",
    motto: { es: "El talento también se premia", en: "Talent gets rewarded too" },
    lineup: ["Jhanky", "Kamerongray", "Superwil", "Vcelest", "Falo KLK"],
    posters: [], // images removed 2026-12-08: only the newest edition's posters are drawn
  },
];
