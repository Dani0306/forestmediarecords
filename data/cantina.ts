/**
 * PICTURES: the files named here left `public/` on 2026-12-19 because the page shows none of them.
 * Restore them from git (before that date) before putting any of this back on the page.
 *
 * NOT ON THE SITE since 2026-12-19. Kept as the record of the event.
 *
 * La Cantina de Trianiss: the FMR Gang's night in Trianiss's cantina, live on Kick
 * (Friday 2026-11-27, 21:00). It already happened: its own section came off the page on
 * 2026-11-29 and it lives on as the number 4 card in "En tendencia" (`data/trending.ts`),
 * which reads the flyer and the channel from here. The chat assistant reads the date.
 *
 * Facts come from the team (flyers in `marketing/cantina-de-trianiss*`, time from Daniel
 * on 2026-11-26). Don't invent any.
 */
export type CantinaPicture = {
  src: string;
  width: number;
  height: number;
  /** CSS object-position inside the 4:5 crop the section shows. */
  focus: string;
  alt: { es: string; en: string };
};

export const cantina: {
  name: { lead: string; host: string };
  date: string;
  time: string;
  end?: string;
  host: string;
  channel: string;
  channelLabel: string;
  picture: CantinaPicture;
} = {
  name: { lead: "La Cantina", host: "Trianiss" },
  date: "2026-11-27",
  time: "21:00",
  host: "Trianiss",
  channel: "https://kick.com/trianiss",
  channelLabel: "kick.com/trianiss",
  picture: {
    src: "/cantina/cantina-fmr-gang.webp",
    width: 900,
    height: 1592,
    focus: "50% 42%",
    alt: {
      es: "Ilustración de la FMR Gang en la cantina con sombreros vueltiaos y ruanas, brindando con cervezas bajo una bandera de Colombia",
      en: "Illustration of the FMR Gang in the cantina in sombreros vueltiaos and ruanas, raising beers under a Colombian flag",
    },
  },
};

/** The start as an ISO instant in Medellín time (noon while the time is unconfirmed). */
export const cantinaIso = `${cantina.date}T${cantina.time || "12:00"}:00-05:00`;
/** When it started (ms), or null if the time was never confirmed. */
export const cantinaStart = cantina.time ? new Date(cantinaIso).getTime() : null;
