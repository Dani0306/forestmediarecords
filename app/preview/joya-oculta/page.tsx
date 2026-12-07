import { notFound } from "next/navigation";
import JoyaOculta from "@/components/JoyaOculta";
import { joyaOculta, type JoyaWeek } from "@/data/joyaOculta";

/**
 * Dev-only preview of "La joya oculta de esta semana", shown whatever the date.
 * - `?real=1`: the real week from data/joyaOculta.ts, to check it before its Thursday.
 * - Otherwise a SAMPLE song (tagged "Ejemplo"): invented title, an existing song cover and
 *   a test tone (public/joya/_sample/, not in git).
 * States: ?joya=playing (the record turns, rail at 42%), ?joya=error,
 * ?cover=none (the printed sleeve), ?clip=none (links only).
 * Instagram share panel: ?share=open (preparing), ready, unsupported (the fallback), error.
 * Poll (sample numbers, no store needed): ?poll=open, sending, voted, already, error, limit.
 * Production returns 404.
 */
type Search = { joya?: string; cover?: string; clip?: string; real?: string; share?: string; poll?: string };

export const metadata = { robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<Search> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const q = await searchParams;
  const forced = q.joya === "playing" || q.joya === "error" ? q.joya : undefined;
  const share = (["open", "ready", "unsupported", "error"] as const).find((s) => s === q.share);
  const poll = (["open", "sending", "voted", "already", "error", "limit"] as const).find((s) => s === q.poll);

  const sample: JoyaWeek = {
    // a week runs Thursday to Wednesday
    from: "2026-12-10",
    to: "2026-12-16",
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
        es: "Aquí va la historia de la canción.",
        en: "The song's story goes here.",
      },
      sample: true,
    },
  };

  return (
    <main className="pt-16">
      <JoyaOculta week={q.real ? joyaOculta : sample} forced={forced} share={share} poll={poll} preview />
    </main>
  );
}
