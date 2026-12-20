import { site } from "./site";

/**
 * PICTURES: the files named here left `public/` on 2026-12-19 because the page shows none of them.
 * Restore them from git (before that date) before putting any of this back on the page.
 *
 * Mundial de Tiraderas 2026: LeoLugoLive's tiradera (diss track) tournament
 * with Forest Media Récords. Source: the team's announcement (2026-10-10).
 *
 * Round dates live in `data/events.ts` (one stream event per round, linked by
 * `eventId`), so the agenda, the hero strip and this section never disagree.
 *
 * The bracket fills in as the competition runs: leave a slot empty ("") until
 * the draw (16 Oct) or the result is known; the UI shows "Por sortear" /
 * "Por definir".
 */
export type Round = {
  eventId: string;
  name: { es: string; en: string };
  body: { es: string; en: string };
  /** Recording of the round on YouTube, once it exists. */
  watchUrl?: string;
  /** Button text for `watchUrl` when it isn't the draw's. */
  watchLabel?: { es: string; en: string };
};

/** A confirmed competitor: Kick name, channel and photo (`public/tiraderas/participants/`).
 * Only the two finalists keep a photo; the section no longer shows the knocked-out players. */
export type Participant = {
  name: string;
  url: string;
  photo?: { src: string; width: number; height: number; focus?: string };
};

/** A confirmed judge: Kick name, channel and photo (always shown). */
export type Judge = Required<Participant>;

export const tiraderas = {
  name: "Mundial de Tiraderas",
  year: "2026",
  host: "LeoLugoLive",
  intro: {
    es: "Seis streamers se enfrentan en tiraderas: barras, indirectas y flow. Cuatro duelos en dos rondas, un sorteo para armar las semifinales y una gran final. El sorteo inicial fue a las 8:00 p. m. y la gran final es el jueves 10 de diciembre a las 9:00 p. m. (hora de Colombia); todo se transmite por Kick en todos los canales.",
    en: "Six streamers face off in tiraderas (diss tracks): bars, shots and flow. Four duels across two rounds, a draw to set the semifinals, and a grand final. The first draw was at 8:00 PM and the grand final is on Thursday 10 December at 9:00 PM Colombia time (UTC−5); everything streams on Kick, on all channels.",
  },
  /**
   * The grand final (set 2026-11-22): the section is built around it. `players` are the two corners,
   * left and right; `beat` is who each one knocked out in the semifinals (21 Nov). The date lives
   * on the `eventId` event. The champion comes from `bracket.champion` or the admin pick ("final").
   */
  grandFinal: {
    eventId: "tiraderas-final",
    players: ["soyjosema", "Coptero"] as [string, string],
    beat: { soyjosema: "Pablomeji4", Coptero: "Cuartiz" } as Record<string, string>,
    /** Once `bracket.champion` is set, the final's hero turns into the champion's and stays on the
     *  first screen until this moment (Medellín time), then the usual hero returns. */
    // ended early on 2026-12-11 (team): the F.M.R hero is back and the tournament is summed up in the Kick section
    championHeroUntil: "2026-12-11T00:00:00-05:00",
  },
  /** Six since 2026-11-14: the six confirmed competitors, no open place. */
  players: 6,
  /** True while a place is a surprise (revealed later) instead of "to be announced". Off since 2026-10-16: all are known. */
  surprise: false,
  /**
   * Confirmed competitors (from the team, 2026-10-12). Fewer than `players`
   * means the rest are still to be announced: the UI fills the gap with
   * "Por anunciar" slots. Bracket names match these `name`s to show the photo.
   */
  participants: [
    {
      name: "soyjosema",
      url: "https://kick.com/soyjosema",
      photo: {
        src: "/tiraderas/participants/soyjosema.avif",
        width: 1200,
        height: 1600,
        focus: "60% 50%",
      },
    },
    {
      name: "Emvy_29",
      url: "https://kick.com/emvy-29",
    },
    {
      name: "Cuartiz",
      url: "https://kick.com/cuartiz",
    },
    {
      // added 2026-10-14
      name: "Cang5",
      url: "https://kick.com/cang5",
    },
    {
      // the eighth, revealed 2026-10-16
      name: "Pablomeji4",
      url: "https://kick.com/pablomeji4",
    },
    {
      // added 2026-11-10 (Round 2 duelist)
      name: "Coptero",
      url: "https://kick.com/coptero",
      photo: {
        src: "/tiraderas/participants/coptero.webp",
        width: 350,
        height: 350,
        focus: "50% 30%",
      },
    },
  ] as Participant[],
  /** Seats on the panel; fewer `judges` than this shows "Por confirmar" for the rest. */
  judgeSeats: 3,
  /** From the team, 2026-10-13: Jaycol, Trianiss and LeoLugoLive (Trianiss and Leo reuse their streamer photos). */
  judges: [
    {
      name: "Jaycol",
      url: "https://kick.com/jaycol",
      photo: {
        src: "/tiraderas/juries/jaycol.jpg",
        width: 447,
        height: 447,
        focus: "50% 55%",
      },
    },
    {
      name: "Trianiss",
      url: "https://kick.com/trianiss",
      // triana1: frames him well square, and no sponsor backdrop behind him
      photo: {
        src: "/streamers/trianiss/trianiss-1.avif",
        width: 1600,
        height: 1066,
        focus: "45% 30%",
      },
    },
    {
      name: "LeoLugoLive",
      url: site.kick.url,
      photo: {
        src: "/streamers/leolugo/leolugo-portrait.avif",
        width: 738,
        height: 1095,
        focus: "50% 22%",
      },
    },
  ] as Judge[],
  /** What each tiradera is scored on. */
  criteria: [
    { es: "Letra", en: "Lyrics" },
    { es: "Ritmo", en: "Rhythm" },
    { es: "Creatividad", en: "Creativity" },
  ],
  prize: {
    amount: 500_000,
    note: {
      es: "Lo aporta LeoLugoLive desde el fondo de inversión de Forest Media Récords.",
      en: "Put up by LeoLugoLive from the Forest Media Récords investment fund.",
    },
  },
  rounds: [
    {
      eventId: "tiraderas-sorteo",
      name: { es: "Sorteo", en: "The draw" },
      watchUrl: "https://youtu.be/bVALI_U5n5g",
      body: {
        es: "El sorteo se hace con papeles, no con una ruleta física, y define los enfrentamientos. Ese día se conocen los cruces, las fechas de cada ronda y los premios.",
        en: "The draw is done with slips of paper, not a physical wheel, and sets the match-ups. That day we learn the pairings, the date of each round and the prizes.",
      },
    },
    {
      eventId: "tiraderas-face-off",
      name: { es: "Face off · Cara a cara", en: "Face off" },
      watchUrl: "https://youtu.be/HAtpw_8Kbb8",
      watchLabel: { es: "Ver el face off", en: "Watch the face off" },
      body: {
        es: "Cinco minutos frente a frente: indirectas, verdades, provocaciones y apuestas entre rivales para prender la rivalidad.",
        en: "Five minutes head to head: shots, truths, taunts and bets between rivals to light up the rivalry.",
      },
    },
    {
      eventId: "tiraderas-ronda-1",
      name: { es: "Primera ronda", en: "Round 1" },
      watchUrl: "https://youtu.be/o6RwpctHIVE",
      watchLabel: { es: "Ver la primera ronda", en: "Watch Round 1" },
      body: {
        es: "Primera parte de los duelos. Soyjosema y Cuartiz avanzaron; Emvy_29 quedó eliminado.",
        en: "The first half of the duels. Soyjosema and Cuartiz moved on; Emvy_29 was eliminated.",
      },
    },
    {
      eventId: "tiraderas-ronda-2",
      name: { es: "Segunda ronda", en: "Round 2" },
      body: {
        es: "Segunda parte de los duelos: Cang5 contra Pablomeji4 y Coptero contra un rival por confirmar. Al final se definen los cruces de las semifinales.",
        en: "The second half of the duels: Cang5 vs Pablomeji4 and Coptero vs an opponent to be confirmed. At the end the semifinal match-ups are set.",
      },
    },
    {
      eventId: "tiraderas-semifinal",
      name: { es: "Semifinales", en: "Semi-finals" },
      body: {
        es: "Soyjosema le ganó a Pablomeji4 y Coptero le ganó a Cuartiz: los dos pasan a la gran final.",
        en: "Soyjosema beat Pablomeji4 and Coptero beat Cuartiz: both go through to the grand final.",
      },
    },
    {
      eventId: "tiraderas-final",
      name: { es: "Gran final", en: "Grand final" },
      body: {
        es: "Soyjosema contra Coptero, cara a cara. Se corona al campeón del Mundial de Tiraderas 2026 y se entrega el premio.",
        en: "Soyjosema vs Coptero, head to head. The 2026 Mundial de Tiraderas champion is crowned and takes the prize.",
      },
    },
  ] as Round[],
  /** How a tiradera is made. */
  making: [
    {
      es: "Cada competidor hace su tiradera como quiera.",
      en: "Each competitor makes their tiradera however they like.",
    },
    {
      es: "Con un beat de YouTube o uno propio; crear el beat suma en creatividad.",
      en: "On a YouTube beat or an original one; making your own beat helps on creativity.",
    },
    { es: "Duran de 3 a 8 minutos.", en: "They run 3 to 8 minutes." },
    { es: "El videoclip es opcional.", en: "A music video is optional." },
  ],
  /**
   * Format (2026-11-08): six competitors announced across four duels, two per round. Round 1 is done
   * (Soyjosema and Cuartiz moved on, Emvy_29 is out); Round 2 plays Cang5 vs Pablomeji4 and
   * Coptero vs an opponent still to be named and ends with a draw for the semifinals; then the final.
   * Who goes through the later stages is picked in the bracket (admin mode); "" = not known yet.
   */
  bracket: {
    /** Round 1 (6 Nov): who is named in the result, and who moved on. */
    round1: { players: ["soyjosema", "Cuartiz", "Emvy_29"] as string[], through: ["soyjosema", "Cuartiz"] as string[] },
    /** Round 2 duels (13 Nov); the winners join Round 1's winners in the semifinals. */
    round2: [
      ["Cang5", "Pablomeji4"],
      ["Coptero", ""],
    ] as string[][],
    /** Round 2's winners and Round 1's winners, 4 in all. */
    semis: 4,
    /** Semifinal match-ups (set 2026-11-15; played Sat 21 Nov, 7 PM). */
    semiDuels: [
      ["soyjosema", "Pablomeji4"],
      ["Coptero", "Cuartiz"],
    ] as string[][],
    /** How many reach the final. */
    finalists: 2,
    // the 2026 champion, from the team on Thursday 10 Dec 2026 (the night of the final)
    champion: "soyjosema",
  },
};

/** The participant behind a bracket name, if confirmed (case-insensitive). */
export const participantByName = (name: string) =>
  name
    ? tiraderas.participants.find(
        (p) => p.name.toLowerCase() === name.toLowerCase(),
      )
    : undefined;
