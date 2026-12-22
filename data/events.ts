/**
 * Agenda: concerts, streams, showcases and releases. The section and every link to it are on the
 * site only while an event is upcoming or live.
 * Dates are ISO strings in Medellín time (UTC-5).
 *
 * Only real, confirmed events go here. `sample: true` would show an
 * "Ejemplo" tag; the live site carries none.
 *
 * MAIN EVENTS: every event says `main: true` or `main: false`.
 *   main: true  → while it is upcoming or live, it takes over the whole first
 *                 screen of the site (poster, title, big countdown). If several
 *                 are marked, the soonest one wins; when it ends, the next takes over.
 *                 With no main event left, the artist video hero comes back.
 *   main: false → a regular event: it shows in the agenda only.
 * Keep `main: true` for the one event that matters most.
 *
 * Finished events keep their facts, not their pictures (removed 2026-12-19, in git before that).
 *
 * PROMOTING A STREAM (or any event) ON THE FIRST SCREEN. The site carries no permanent Kick
 * content (team, 2026-12-19): a stream is promoted here, while it lasts.
 *   1. Add the event with `type: "stream"`, `main: true` and its real `start`.
 *   2. Give its real `end`. Without one it leaves the hero 2 hours after it starts, even if the
 *      stream is still on.
 *   3. `url`: the channel it goes out on. The button then reads "Ver en Kick"; without a `url` it
 *      falls back to `site.kick.url`.
 *   4. `image` + `poster` (its size in pixels): the poster, whole.
 *   5. One main event at a time: set `main: false` on the others, or the soonest one wins.
 *   6. When it ends it leaves on its own in every open browser, but the page is built with the
 *      event in it: redeploy afterwards so the first paint no longer shows it.
 */
export type EventType = "concert" | "stream" | "showcase" | "release";

export type ForgeEvent = {
  id: string;
  type: EventType;
  title: { es: string; en: string };
  artists: string[]; // artist slugs
  /** Performers who are not on the label's roster, by name as printed on the poster. */
  guests?: string[];
  start: string;
  /** Defaults to start + 2h when omitted. */
  end?: string;
  /** Venue name for live shows; for streams use "Kick". */
  place: { es: string; en: string };
  /** Street address, for the calendar file and the chat assistant; `place` stays short for the cards. */
  address?: { es: string; en: string };
  url?: string; // tickets, Kick channel or release link
  /** Recording of a finished event (Kick VOD, YouTube). Streams without one fall back to the Kick channel. */
  replay?: string;
  /** Main event? true → takes over the hero's first screen (see the note above). Required. */
  main: boolean;
  /** Event picture (agenda card and hero); defaults to the lead artist's photo. */
  image?: string;
  /**
   * The image is a poster (artwork with text): give its pixel size and the hero
   * shows it whole, in full colour, in its own shape (the panel sizes around it).
   */
  poster?: { width: number; height: number };
  /**
   * The poster is the priority of the takeover: it's shown large (most of the first screen on
   * phones), even if that pushes the countdown below the fold. Needs `poster`. In the default hero
   * (components/SongHero.tsx) the whole flyer takes the artist's place, over a glow made from itself.
   */
  posterLead?: boolean;
  /** Alt text for `image` when it is the event's own artwork (defaults to the title). */
  imageAlt?: { es: string; en: string };
  /** One line under the title in the default hero (components/SongHero.tsx): what the event is and who. */
  tagline?: { es: string; en: string };
  /**
   * The background of the default hero (`prompts/hero-design.md`): a loop, or a still photo, each in a
   * wide cut (the artist at the right) and a tall 2:3 cut for phones. With one of them, a main event
   * leads in the default hero instead of the older takeover.
   */
  heroVideo?: { mp4: string; webm?: string; poster: string; tall?: { mp4: string; webm?: string; poster: string } };
  heroPhoto?: { src: string; tall: string };
  /** Visitors confirm whether they'll come, on the hero, until it starts (app/api/event-rsvp/route.ts). */
  rsvp?: boolean;
  /** A first screen designed for this event alone (components/ClubHero.tsx), in place of the standard takeover. */
  customHero?: "fmr-club";
  /**
   * After the event ends its custom hero stays until this date to thank the people who came, with a
   * poll on how it went (app/api/event-vote/route.ts). Needs `customHero`.
   */
  thanksUntil?: string;
  /** More posters of the same event (same shape as `image`), fanned behind it in the takeover. */
  gallery?: string[];
  /** In-page section that covers the event in depth (e.g. "#tiraderas"): the hero strip links to it. */
  section?: string;
  sample?: boolean;
};

export const events: ForgeEvent[] = [
  // {
  //   id: "studio-session-lentino",
  //   type: "stream",
  //   main: false,
  //   title: {
  //     es: "Sesión en vivo desde el estudio",
  //     en: "Live session from the studio",
  //   },
  //   artists: ["lentino"],
  //   start: "2026-10-09T20:00:00-05:00",
  //   place: { es: "Kick", en: "Kick" },
  //   image: "/artists/lentino/lentino-2.avif",
  //   sample: false,
  // },
  // Futuras Promesas 4 (data/futurasPromesas.ts): the three posters print 7 de noviembre, 9 PM, kick.com/leolugolive.
  {
    id: "futuras-promesas-4",
    type: "stream",
    main: true,
    title: { es: "Futuras Promesas 4", en: "Futuras Promesas 4" },
    artists: [],
    start: "2026-11-07T21:00:00-05:00",
    place: { es: "Kick · kick.com/leolugolive", en: "Kick · kick.com/leolugolive" },
    url: "https://kick.com/leolugolive",
    replay: "https://youtu.be/p_ai7crPUf0",
    // the guest judge's poster leads; the competitors' fan out behind it
  },
  {
    id: "futuras-promesas-3",
    type: "stream",
    main: false,
    title: { es: "Futuras promesas #3", en: "Futuras promesas #3" },
    artists: [""],
    start: "2026-10-07T21:00:00-05:00",
    end: "2026-10-08T00:00:00-05:00",
    place: {
      es: "Estudio Forest Media · Sabaneta",
      en: "Forest Media headquarters · Medellín",
    },
    sample: false,
  },
  // Mundial de Tiraderas 2026 (data/tiraderas.ts): the draw is at 8 PM and every later round at 7:30 PM (Colombia time), on Kick, all channels.
  // TODO: swap `image` for the official poster when it's ready.
  {
    id: "tiraderas-sorteo",
    type: "stream",
    main: false,
    title: {
      es: "Mundial de Tiraderas · Sorteo",
      en: "Mundial de Tiraderas · The draw",
    },
    artists: [],
    start: "2026-10-16T20:00:00-05:00",
    place: { es: "Kick · todos los canales", en: "Kick · all channels" },
  },
  {
    id: "tiraderas-face-off",
    type: "stream",
    main: false,
    title: {
      es: "Mundial de Tiraderas · Face off",
      en: "Mundial de Tiraderas · Face off",
    },
    artists: [],
    start: "2026-10-23T19:30:00-05:00",
    place: { es: "Kick · todos los canales", en: "Kick · all channels" },
  },
  {
    id: "tiraderas-ronda-1",
    type: "stream",
    main: false,
    title: {
      es: "Mundial de Tiraderas · Primera ronda",
      en: "Mundial de Tiraderas · Round 1",
    },
    artists: [],
    start: "2026-11-06T19:30:00-05:00",
    place: { es: "Kick · todos los canales", en: "Kick · all channels" },
    // the team asked for Jaycol (judge) on this round, watched from his channel.
    url: "https://kick.com/jaycol",
    replay: "https://youtu.be/o6RwpctHIVE",
  },
  {
    id: "tiraderas-ronda-2",
    type: "stream",
    main: false,
    title: {
      es: "Mundial de Tiraderas · Segunda ronda",
      en: "Mundial de Tiraderas · Round 2",
    },
    artists: [],
    start: "2026-11-13T19:30:00-05:00",
    place: { es: "Kick · todos los canales", en: "Kick · all channels" },
  },
  {
    id: "tiraderas-semifinal",
    type: "stream",
    main: false,
    title: {
      es: "Mundial de Tiraderas · Semifinales",
      en: "Mundial de Tiraderas · Semi-finals",
    },
    artists: [],
    start: "2026-11-21T19:00:00-05:00",
    place: { es: "Kick · todos los canales", en: "Kick · all channels" },
  },
  {
    id: "tiraderas-final",
    type: "stream",
    // on the hero again from Thursday 10 Dec 2026 (team), the day of the final: it takes over the
    // first screen, flyer led large with the countdown, until the event ends (start + 2 h, no `end`
    // given). Back to `false` on 2026-12-11: the F.M.R release takeover returns.
    main: false,
    title: {
      es: "Gran final de Tiraderas · Soyjosema vs Coptero",
      en: "Tiraderas grand final · Soyjosema vs Coptero",
    },
    artists: [],
    // moved by the team on 2026-11-26 (was Sat 28 Nov, 7:30 PM) to Sun 29 Nov, on 2026-11-29 to
    // Saturday 5 Dec, 7 PM, and on 2026-12-05 to Thursday 10 Dec, 9 PM Bogotá
    start: "2026-12-10T21:00:00-05:00",
    place: { es: "Kick · todos los canales", en: "Kick · all channels" },
    // the official 9:16 story for the final (2026-11-29; source in marketing/tiraderas-gran-final/),
    // led large in the takeover at the team's request. v4 (2026-12-05) prints Thursday 10 Dec, 9 PM.
    // section: "#tiraderas" (the section is off the page since 2026-12-10)
  },
  // FMR Club, the label's first official event (team, 2026-12-13; poster 2026-12-15). Title, line-up
  // and address as printed on the poster. It leads the site with a hero of its own, type only, until it ends
  // (start + 2 h: no end time given), then the F.M.R release takeover returns. No ticket link given.
  {
    id: "khora-perreo",
    type: "concert",
    main: true,
    title: { es: "FMR Club", en: "FMR Club" },
    artists: ["lentino", "leykan", "renzo"],
    guests: ["Falo KLK", "Cheese Wiz", "Kameron Gray"],
    start: "2026-12-17T21:00:00-05:00",
    place: { es: "KHORA PERREO · Medellín", en: "KHORA PERREO · Medellín" },
    address: {
      es: "KHORA PERREO, Provenza, Cra 35 # 7-83, segundo piso de Perro Negro, Medellín",
      en: "KHORA PERREO, Provenza, Cra 35 # 7-83, second floor of Perro Negro, Medellín",
    },
    customHero: "fmr-club",
    // the team (2026-12-18): it was a success; the hero thanked everyone who came and asked how it
    // went. Closed on 2026-12-19, when "Feliz Navidad" took the first screen (it was to run to 25 Dec).
    thanksUntil: "2026-12-19T12:00:00-05:00",
  },
  // Leykan × Proxxent's "Clase Sport" listening party (team, 2026-12-21), as the flyer prints it.
  // No address, end time or ticket link given: it leads the hero until start + 2 h (10 PM).
  {
    id: "clase-sport-listening-party",
    type: "release",
    main: true,
    title: { es: "Clase Sport", en: "Clase Sport" },
    tagline: { es: "Listening party de Leykan × Proxxent", en: "Leykan × Proxxent listening party" },
    artists: ["leykan"],
    guests: ["Proxxent"],
    start: "2026-12-22T20:00:00-05:00",
    place: { es: "Caudillo Bar · Sabaneta", en: "Caudillo Bar · Sabaneta" },
    image: "/main-event/clase-sport-flyer.webp",
    imageAlt: {
      es: "Afiche de la listening party de «Clase Sport», de Leykan y Proxxent: Leykan sentado sobre un carro negro con las puertas abiertas, bajo el título en letras rojas. Martes 22 de diciembre, 8 PM, Caudillo Bar, Sabaneta",
      en: "Flyer for the “Clase Sport” listening party by Leykan and Proxxent: Leykan sitting on a black car with its doors open, under the title in red letters. Tuesday, December 22, 8 PM, Caudillo Bar, Sabaneta",
    },
    poster: { width: 756, height: 1344 },
    // the flyer leads the hero, whole (team, 2026-12-21): no photo of Leykan behind it
    posterLead: true,
    rsvp: true,
  },
];

export const eventEnd = (e: ForgeEvent) =>
  e.end
    ? new Date(e.end).getTime()
    : new Date(e.start).getTime() + 2 * 3600_000;

export type Heat = "live" | "white" | "hot" | "warm" | "embers" | "cold";

const DAY = 24 * 3600_000;

/**
 * Temperature is the agenda's state vocabulary:
 * live = on air now, white = within 72h, hot = within 7 days,
 * warm = within 3 weeks, embers = further out, cold = finished.
 */
export function heatOf(e: ForgeEvent, now: number): Heat {
  const start = new Date(e.start).getTime();
  const end = eventEnd(e);
  if (now >= end) return "cold";
  if (now >= start) return "live";
  const d = start - now;
  if (d <= 3 * DAY) return "white";
  if (d <= 7 * DAY) return "hot";
  if (d <= 21 * DAY) return "warm";
  return "embers";
}

/** Continuous temperature 0–1 (1 = on air), so rows in the same state still read hotter or cooler. */
export function heatLevel(e: ForgeEvent, now: number) {
  const start = new Date(e.start).getTime();
  if (now >= eventEnd(e)) return 0;
  if (now >= start) return 1;
  const days = (start - now) / DAY;
  return Math.max(0.08, Math.min(0.97, 1 - Math.log1p(days) / Math.log1p(90)));
}

export const upcoming = (now: number) =>
  events
    .filter((e) => eventEnd(e) > now)
    .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());

export const past = (now: number) =>
  events
    .filter((e) => eventEnd(e) <= now)
    .sort((a, b) => new Date(b.start).getTime() - new Date(a.start).getTime());

/** The next main event (`main: true`), or undefined. */
export const nextMain = (now: number) => upcoming(now).find((e) => e.main);

/** The next secondary event (`main: false`), or undefined. */
export const nextSecondary = (now: number) =>
  upcoming(now).find((e) => !e.main);

/** An event that has ended and is still thanking the people who came (`thanksUntil`), or undefined. */
export const thanking = (now: number) =>
  events.find((e) => e.customHero && e.thanksUntil && eventEnd(e) <= now && now < new Date(e.thanksUntil).getTime());
