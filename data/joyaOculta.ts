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
 *    - `spotify`, `youtube`: links to the whole song. Either can be left out; with no `spotify`
 *      the YouTube link becomes the section's one hot button.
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
  // fourth gem, Thursday 24 December (shipped on Friday 25): a week runs Thursday to Wednesday; the next is Thursday 31
  from: "2026-12-24",
  to: "2026-12-30",
  song: {
    artist: "renzo",
    // as Spotify lists it
    title: "Feliz Navidad (Freestyle)",
    cover: { src: "/joya/2026-12-24/feliz-navidad-cover.webp", width: 640, height: 640 },
    // 0:20.7 → 0:50.9: the chorus with the full beat, then the first verse; cut by Claude
    clip: "/joya/2026-12-24/feliz-navidad-fragmento.mp3",
    spotify: "https://open.spotify.com/track/7xcjZJ4YK60VYtfuKcHgvu",
    youtube: "https://www.youtube.com/watch?v=KU_zD5aoj6o",
    explicit: true,
    // from the team's reason, 2026-12-25
    note: {
      es: "La elegimos porque va con la época del año que estamos viviendo: la Navidad.",
      en: "We picked it because it suits the time of year we're going through: Christmas.",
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
