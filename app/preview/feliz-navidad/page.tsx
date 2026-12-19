import { notFound } from "next/navigation";
import SongHero from "@/components/SongHero";
import { releases } from "@/data/releases";

/**
 * Dev-only preview of the "Feliz Navidad" hero with its poll (sample numbers, no store needed):
 * ?poll=open, sending, voted, already, error, limit. Production returns 404.
 */
type Search = { poll?: string };

export const metadata = { robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<Search> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const q = await searchParams;
  const poll = (["open", "sending", "voted", "already", "error", "limit"] as const).find((s) => s === q.poll) ?? "open";
  const r = releases.find((x) => x.slug === "feliz-navidad");
  if (!r) notFound();
  return (
    <main id="main">
      <SongHero r={r} pollForced={poll} />
    </main>
  );
}
