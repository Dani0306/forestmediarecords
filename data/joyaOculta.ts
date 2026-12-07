/**
 * "La joya oculta de esta semana": ONE lesser-known song a week, picked by the team from
 * Lentino, RS el Italiano or Leykan (Lowkey and Nikosan join once they release with Forest;
 * from the team, 2026-12-04). It is the second section of the page, right after the hero:
 * the record is pulled out of the crate, visitors hear ~30 s of it here, and Spotify and
 * YouTube have the whole song.
 *
 * A new gem comes out every THURSDAY (from the team, 2026-12-06): the section says so and
 * counts down to the next one. The song only appears from 00:00 (Medellín) on its `from`
 * day, so it can be shipped early and comes out by itself on the Thursday; before that the
 * section stays hidden and the chat assistant doesn't reveal it.
 *
 * Every week (drop the cover and the fragment in `joya-semana/` and ask Claude to process
 * them, or by hand):
 * 1. Set `from` to the Thursday it comes out and `to` to the Wednesday after (YYYY-MM-DD).
 * 2. Replace `song`:
 *    - `artist`: the slug in `data/artists.ts` ("lentino", "renzo" or "leykan").
 *    - `title`: as Spotify lists it.
 *    - `cover`: square artwork in a folder named after `from` inside `public/joya/` (WebP,
 *      ~640 px). Without one, the sleeve is printed with the title.
 *      The Instagram story image (/joya/story/es|en) uses a JPEG copy of it at the fixed path
 *      `assets/story/cover.jpg`, with this week's `from` in `assets/story/cover.json`.
 *    - `clip`: the ~30 s MP3 in the same folder (1 s fade in, 2 s fade out, 128 kbps).
 *      Without one, the song shows only its links.
 *    - `spotify`, `youtube`: links to the whole song.
 *    - `note`: optional, the song's story / why it's the gem (ES and EN), from the team's own
 *      words. Never make one up.
 * 3. Overwrite `assets/story/cover.jpg` with a JPEG of the new cover and set `from` in
 *    `assets/story/cover.json`: the Instagram story image (/joya/story/es|en) uses them.
 * 4. Delete last week's folder in `public/joya/`.
 *
 * With `song: null` the section is hidden. Never put a placeholder song here: the design
 * can be reviewed with a sample song at /preview/joya-oculta (`npm run dev`).
 */
export type JoyaSong = {
  artist: string;
  title: string;
  cover?: { src: string; width: number; height: number };
  clip?: string;
  spotify?: string;
  youtube?: string;
  year?: string;
  explicit?: boolean;
  note?: { es: string; en: string };
  /** Sample content: tagged "Ejemplo" (preview route only). */
  sample?: boolean;
};

export type JoyaWeek = {
  from: string;
  to: string;
  song: JoyaSong | null;
};

export const joyaOculta: JoyaWeek = {
  // first gem, from the team on 2026-12-06: released early, the same day, at the team's
  // request; it runs until Wednesday 16, and from Thursday 17 December every gem is a Thursday
  from: "2026-12-06",
  to: "2026-12-16",
  song: {
    artist: "renzo",
    title: "Messi",
    // the "Terranova" EP artwork (Spotify's 640 px copy of the cover the team sent)
    cover: { src: "/joya/2026-12-06/messi-cover.webp", width: 640, height: 640 },
    // 1:25 → 1:55 of the song, as the team asked
    clip: "/joya/2026-12-06/messi-fragmento.mp3",
    spotify: "https://open.spotify.com/album/5aU2lUWcACVLKiu3Pcyg6T?highlight=spotify:track:23xMCtl9GTGMmORWKgnHmd",
    youtube: "https://www.youtube.com/watch?v=MPE1keqszjM",
    // the cover carries the Parental Advisory label
    explicit: true,
    // written from the team's description (2026-12-06)
    note: {
      es: "RS el Italiano grabó el video oficial de «Messi» en Madrid, en busca de inspiración para su EP «Terranova», del que hace parte esta canción. Es trap y rap donde se luce como compositor: una de sus canciones favoritas y también una de las favoritas del equipo.",
      en: "RS el Italiano shot the official video for “Messi” in Madrid, looking for inspiration for his EP “Terranova”, which this song is part of. It's trap and rap where he shows off his songwriting: one of his favourite songs, and one of the team's favourites too.",
    },
  },
};

/** The gem's release day: Thursday (0 = Sunday). */
export const RELEASE_WEEKDAY = 4;

/** The week's song is out: from 00:00 Medellín on its `from` day. */
export function joyaLive(week: JoyaWeek, now: number) {
  if (!week.song || !week.from) return false;
  return now >= new Date(`${week.from}T00:00:00-05:00`).getTime();
}

/** "Semana del 1 al 7 de diciembre" / "Week of 1–7 December" (months only when they differ). */
export function weekLabel(week: JoyaWeek, lang: "es" | "en") {
  if (!week.from || !week.to) return "";
  const at = (d: string) => new Date(`${d}T12:00:00-05:00`);
  const tz = "America/Bogota";
  const day = (d: string) => new Intl.DateTimeFormat("en-US", { timeZone: tz, day: "numeric" }).format(at(d));
  const month = (d: string) =>
    new Intl.DateTimeFormat(lang === "es" ? "es-CO" : "en-GB", { timeZone: tz, month: "long" }).format(at(d));
  const same = month(week.from) === month(week.to);
  if (lang === "es") {
    return same
      ? `Semana del ${day(week.from)} al ${day(week.to)} de ${month(week.to)}`
      : `Semana del ${day(week.from)} de ${month(week.from)} al ${day(week.to)} de ${month(week.to)}`;
  }
  return same
    ? `Week of ${day(week.from)}–${day(week.to)} ${month(week.to)}`
    : `Week of ${day(week.from)} ${month(week.from)} – ${day(week.to)} ${month(week.to)}`;
}

/**
 * When the next gem comes out (Medellín time): today on the week's own `from` day (it just
 * came out), the day after the current week's `to` while that week runs (so a longer week, like the first one, counts to its real end), otherwise
 * the next Thursday. Days until then (0 on the day: it's out today), the weekday's name
 * ("jueves" / "Thursday") and the date ("17 de diciembre" / "17 December").
 */
export function nextRelease(now: number, lang: "es" | "en", week: JoyaWeek = joyaOculta) {
  const tz = "America/Bogota";
  const locale = lang === "es" ? "es-CO" : "en-GB";
  const DAY = 24 * 3600_000;
  // today's calendar day in Medellín, as a UTC midnight, so day differences are whole days
  const ymd = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  const today = Date.parse(`${ymd}T00:00:00Z`);
  const start = week.from ? Date.parse(`${week.from}T00:00:00Z`) : NaN;
  const end = week.to ? Date.parse(`${week.to}T00:00:00Z`) : NaN;
  let days: number;
  if (today === start) {
    days = 0; // the week's gem came out today
  } else if (!Number.isNaN(end) && today <= end) {
    days = Math.round((end + DAY - today) / DAY);
  } else {
    const dow = new Date(today).getUTCDay();
    days = (RELEASE_WEEKDAY - dow + 7) % 7;
  }
  // noon on the target day, so the weekday and date read right in Medellín
  const at = today + days * DAY + 17 * 3600_000;
  const day = new Intl.DateTimeFormat(locale, { timeZone: tz, weekday: "long" }).format(at);
  const date = new Intl.DateTimeFormat(locale, { timeZone: tz, day: "numeric", month: "long" }).format(at);
  return { days, day, date };
}
