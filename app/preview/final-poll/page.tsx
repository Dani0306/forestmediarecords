import { notFound } from "next/navigation";
import FinalPoll, { type FinalPollForced } from "@/components/tiraderas/FinalPoll";
import { participantByName, tiraderas as T } from "@/data/tiraderas";

/**
 * Dev-only preview of the grand-final poll, with sample numbers (no store needed).
 * ?state=open | sending | voted | already | closed | error | limit. Production returns 404.
 */
export const metadata = { robots: { index: false } };

const STATES = ["open", "sending", "voted", "already", "closed", "error", "limit"] as const;

export default async function Page({ searchParams }: { searchParams: Promise<{ state?: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const q = await searchParams;
  const state = STATES.find((s) => s === q.state) as FinalPollForced | undefined;
  const [a, b] = T.grandFinal.players.map(participantByName);
  if (!a || !b) notFound();
  return (
    <main data-heat="white" className="mx-auto max-w-[1440px] px-4 pt-24 pb-24 sm:px-6 lg:px-10">
      <FinalPoll event={T.grandFinal.eventId} players={[a, b]} forced={state ?? "open"} />
    </main>
  );
}
