/**
 * "La joya oculta de esta semana": one lesser-known song per artist, picked by
 * the team every week. It is the second section of the page, right after the hero.
 * Visitors flip through the crate, pull a record out and hear ~30 s of it here;
 * Spotify and YouTube have the whole song.
 *
 * Every week:
 * 1. Set `from` and `to` (YYYY-MM-DD, Medellín) to the week's first and last day.
 * 2. Replace `songs`: one entry per artist who has songs with the label, in the order they
 *    should stand in the crate. Today that is Lentino, RS el Italiano and Leykan; Lowkey and
 *    Nikosan join once they release with Forest (from the team, 2026-12-04).
 *    - `artist`: the slug in `data/artists.ts` ("lentino", "renzo", "leykan").
 *    - `title`: as Spotify lists it.
 *    - `cover`: square artwork in `public/joya/<from>/` (WebP, ~640 px). Without one, the
 *      sleeve is printed with the title.
 *    - `clip`: the ~30 s MP3 in `public/joya/<from>/` (1 s fade in, 2 s fade out, 128 kbps).
 *      Without one, the song shows only its links.
 *    - `spotify`, `youtube`: links to the whole song.
 *    - `note`: optional, the team's own line on why it's the gem (ES and EN). Never write one
 *      for them.
 * 3. Delete last week's folder in `public/joya/`.
 *
 * With no songs the section is hidden. Never put placeholder songs here: the design
 * can be reviewed with sample data at /preview/joya-oculta (`npm run dev`).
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
  songs: JoyaSong[];
};

export const joyaOculta: JoyaWeek = {
  from: "",
  to: "",
  songs: [],
};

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
