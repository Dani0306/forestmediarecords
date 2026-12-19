import { heroRelease, releases } from "@/data/releases";
import { scorePoll } from "@/lib/scorePoll";

/**
 * The hero song's poll: a score from 1 to 10 (first used for "Feliz Navidad", team, 2026-12-19).
 * Open while the song leads the first screen (`heroRelease` in data/releases.ts) and its release
 * says `poll: true`. Rules and environment variables: lib/scorePoll.ts.
 */
export const { GET, POST } = scorePoll(
  "release",
  (id) => id === heroRelease && releases.some((r) => r.slug === id && r.poll),
);
