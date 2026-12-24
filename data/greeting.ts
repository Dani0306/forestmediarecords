/**
 * The label's Christmas 2026 greeting on the first screen (components/ChristmasHero.tsx).
 *
 * It leads from publishing until `until` (Medellín time), below a main event and above the release
 * that normally leads, which then returns by itself. To take it down early, set `until` to a past date.
 * The heading is set in three lines whose sizes are measured for these words (`.xmas-*` in
 * app/globals.css): changing them means measuring again.
 */
type Text = { es: string; en: string };

export const greeting = {
  until: "2027-01-01T00:00:00-05:00",
  /** The heading, in the three pieces the type is set in. */
  lines: {
    es: ["Forest Media Récords", "les desea una", "feliz Navidad"],
    en: ["Forest Media Récords", "wishes you a", "merry Christmas"],
  },
  message: {
    es: "Gracias por todo lo que hemos logrado hasta aquí. El próximo año la vamos a romper.",
    en: "Thank you for everything we've achieved so far. Next year, we're going to kill it.",
  } satisfies Text,
  /** Leykan's EP "Clase Sport" (5 songs, 2026-12-22), from the team on 2026-12-24. */
  spotify: "https://open.spotify.com/album/6ZSOCLHORm0U2ZaUC4PB4z",
  ep: { es: "Canciones del EP «Clase Sport»", en: "Songs on the EP “Clase Sport”" } satisfies Text,
  /** The EP's songs, as Spotify orders them, with the size of each title's lettering (public/hero/christmas/). */
  tracks: [
    { title: "Clase Sport", width: 241, height: 138 },
    { title: "Perdona mis pecados, ft. Feeldalove", width: 471, height: 186 },
    { title: "B4byface", width: 376, height: 110 },
    { title: "Nada personal", width: 356, height: 115 },
    { title: "Santo, ft. T-Onthebeat", width: 326, height: 118 },
  ],
  hatHeight: 447,
  /** The EP's visualizer, from the team: it opens whole when the scene is tapped. */
  image: {
    src: "/hero/leykan-ep-visualizer.webp",
    width: 1220,
    height: 1566,
    alt: {
      es: "Visualizer del EP «Clase Sport», de Leykan: él sentado sobre un carro negro con las puertas abiertas, bajo la lista de canciones: Clase Sport, Perdona mis pecados, B4byface, Nada personal y Santo",
      en: "Visualizer for Leykan's EP “Clase Sport”: he sits on a black car with its doors open, under the track list: Clase Sport, Perdona mis pecados, B4byface, Nada personal and Santo",
    } satisfies Text,
  },
};

export const greetingOn = (now: number) => now < new Date(greeting.until).getTime();
