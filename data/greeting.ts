/**
 * A dated greeting from the label on the first screen: a picture shown whole, the greeting as the
 * heading, one short message and one link (components/SongHero.tsx, `GreetingHero`).
 *
 * It leads from publishing until `until` (Medellín time), below a main event and above the release
 * that normally leads, which then returns by itself. To take it down early, set `until` to a past
 * date. For the next one, replace the texts, the picture (in `public/hero/`), the link and the date.
 */
type Text = { es: string; en: string };

export const greeting = {
  until: "2027-01-01T00:00:00-05:00",
  title: {
    es: "Forest Media Récords les desea una feliz Navidad",
    en: "Forest Media Récords wishes you a merry Christmas",
  } satisfies Text,
  message: {
    es: "Gracias por todo lo que hemos logrado hasta aquí. El próximo año la vamos a romper.",
    en: "Thank you for everything we've achieved so far. Next year, we're going to kill it.",
  } satisfies Text,
  /** Leykan's EP "Clase Sport" (5 songs, 2026-12-22), from the team on 2026-12-24. */
  spotify: "https://open.spotify.com/album/6ZSOCLHORm0U2ZaUC4PB4z",
  /** The EP's visualizer, from the team. */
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
