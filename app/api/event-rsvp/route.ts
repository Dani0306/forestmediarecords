import { events } from "@/data/events";
import { scorePoll } from "@/lib/scorePoll";

/**
 * An event's RSVP: "¿Vas a estar con nosotros?", answer 1 = "Ahí estaré", 2 = "Esta vez no", one per
 * browser per event (first used for the "Clase Sport" listening party, team, 2026-12-21). Open for
 * events with `rsvp: true` until they start, by the server clock. Rules and environment variables:
 * lib/scorePoll.ts.
 */
export const { GET, POST } = scorePoll(
  "rsvp",
  (id) => {
    const e = events.find((x) => x.id === id);
    return Boolean(e?.rsvp) && Date.now() < new Date(e!.start).getTime();
  },
  2,
);
