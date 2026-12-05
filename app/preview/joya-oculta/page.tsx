import { notFound } from "next/navigation";
import JoyaOculta from "@/components/JoyaOculta";
import type { JoyaWeek } from "@/data/joyaOculta";

/**
 * Dev-only preview of "La joya oculta de esta semana" with SAMPLE songs (tagged
 * "Ejemplo"), so the crate can be reviewed before the team's first week arrives in
 * data/joyaOculta.ts. Covers are song covers or artist photos, titles are invented,
 * and the clip is a test tone (public/joya/_sample/, not in git). Production returns 404.
 * States: ?joya=playing (the chosen record turns, progress at 42%), ?joya=error.
 */
const tone = "/joya/_sample/tone.mp3";
const spotify = "https://open.spotify.com/";

const sample: JoyaWeek = {
  from: "2026-12-07",
  to: "2026-12-13",
  songs: [
    {
      artist: "lentino",
      title: "Canción de ejemplo",
      cover: { src: "/top/lentino/dragon.webp", width: 748, height: 724 },
      clip: tone,
      spotify,
      youtube: "https://www.youtube.com/",
      year: "2024",
      explicit: true,
      note: {
        es: "Aquí va la línea del equipo sobre por qué es la joya de la semana.",
        en: "The team's line on why it's this week's gem goes here.",
      },
      sample: true,
    },
    {
      artist: "renzo",
      title: "Otra de ejemplo",
      cover: { src: "/top/RS/nalguita.webp", width: 640, height: 640 },
      clip: tone,
      spotify,
      year: "2025",
      sample: true,
    },
    {
      artist: "leykan",
      title: "Ejemplo de Leykan",
      cover: { src: "/artists/leykan/leykan-2.avif", width: 1400, height: 2100 },
      clip: tone,
      spotify,
      sample: true,
    },
    { artist: "lowkey", title: "Sin portada aún", clip: tone, spotify, sample: true },
    {
      artist: "nikosan",
      title: "Sin fragmento aún",
      cover: { src: "/artists/nikosan/nikosan-1.avif", width: 3024, height: 4032 },
      spotify,
      sample: true,
    },
  ],
};

export const metadata = { robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ joya?: string | string[] }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const state = (await searchParams).joya;
  const forced = state === "playing" || state === "error" ? state : undefined;
  return (
    <main className="pt-16">
      <JoyaOculta week={sample} forced={forced} />
    </main>
  );
}
