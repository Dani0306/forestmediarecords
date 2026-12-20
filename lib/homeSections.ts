import { upcoming } from "@/data/events";
import { joyaLive, joyaOculta } from "@/data/joyaOculta";
import { useNow } from "./i18n";

/**
 * Which time-dependent home sections are on the page right now: the header, the footer, the 404 and
 * the heroes link to them only while they are there. The agenda needs an upcoming event; the gem
 * needs its song out. A slow clock, with the build time first so server and client agree.
 */
export function useHomeSections() {
  const now = useNow(60_000) ?? Number(process.env.BUILD_TIME);
  return { agenda: upcoming(now).length > 0, joya: joyaLive(joyaOculta, now) };
}
