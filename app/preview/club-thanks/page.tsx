import { notFound } from "next/navigation";
import ClubHero from "@/components/ClubHero";
import { events } from "@/data/events";

/**
 * Dev-only preview of FMR Club's thank-you hero, shown whatever the date.
 * Poll (sample numbers, no store needed): ?poll=open, sending, voted, already, error, limit.
 * Production returns 404.
 */
type Search = { poll?: string };

export const metadata = { robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<Search> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const q = await searchParams;
  const poll = (["open", "sending", "voted", "already", "error", "limit"] as const).find((s) => s === q.poll) ?? "open";
  const e = events.find((x) => x.id === "khora-perreo");
  if (!e) notFound();
  return (
    <main id="main">
      <ClubHero e={e} now={null} thanks pollForced={poll} />
    </main>
  );
}
