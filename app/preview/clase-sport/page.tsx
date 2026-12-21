import { notFound } from "next/navigation";
import { EventHero } from "@/components/SongHero";
import { events } from "@/data/events";

/**
 * Dev-only preview of the "Clase Sport" listening party hero, whatever the date.
 * RSVP (sample numbers, no store needed): ?rsvp=open, sending, yes, no, already, error, limit.
 * Production returns 404.
 */
type Search = { rsvp?: string };

export const metadata = { robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<Search> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const q = await searchParams;
  const rsvp = (["open", "sending", "yes", "no", "already", "error", "limit"] as const).find((s) => s === q.rsvp) ?? "open";
  const e = events.find((x) => x.id === "clase-sport-listening-party");
  if (!e) notFound();
  return (
    <main id="main">
      <EventHero e={e} rsvpForced={rsvp} />
    </main>
  );
}
