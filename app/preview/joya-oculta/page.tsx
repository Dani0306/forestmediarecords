import { notFound } from "next/navigation";
import JoyaOculta from "@/components/JoyaOculta";
import type { JoyaWeek } from "@/data/joyaOculta";

/**
 * Dev-only preview of "La joya oculta de esta semana" with a SAMPLE song (tagged
 * "Ejemplo"), so the design can be reviewed before the team's first pick arrives in
 * data/joyaOculta.ts. The title is invented, the cover is an existing song cover and
 * the clip is a test tone (public/joya/_sample/, not in git). Production returns 404.
 * States: ?joya=playing (the record turns, rail at 42%), ?joya=error,
 * ?cover=none (the printed sleeve), ?clip=none (links only).
 */
type Search = { joya?: string; cover?: string; clip?: string };

export const metadata = { robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<Search> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const q = await searchParams;
  const forced = q.joya === "playing" || q.joya === "error" ? q.joya : undefined;

  const week: JoyaWeek = {
    // a week runs Friday to Thursday
    from: "2026-12-04",
    to: "2026-12-10",
    song: {
      artist: "lentino",
      title: "Canción de ejemplo",
      cover: q.cover === "none" ? undefined : { src: "/top/lentino/dragon.webp", width: 748, height: 724 },
      clip: q.clip === "none" ? undefined : "/joya/_sample/tone.mp3",
      spotify: "https://open.spotify.com/",
      youtube: "https://www.youtube.com/",
      year: "2024",
      explicit: true,
      note: {
        es: "Aquí va la línea del equipo sobre por qué es la joya de la semana.",
        en: "The team's line on why it's this week's gem goes here.",
      },
      sample: true,
    },
  };

  return (
    <main className="pt-16">
      <JoyaOculta week={week} forced={forced} />
    </main>
  );
}
