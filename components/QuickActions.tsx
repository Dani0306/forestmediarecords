"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";

/** The home's two actions: send music (hot) and book the studio (steel). Absolute links, so they work from any page. */
const ACTIONS = [
  { href: "/#demos", id: "music", plate: "btn-hot" },
  { href: "/#estudio", id: "studio", plate: "btn-steel" },
] as const;

/** Desktop, in the header bar. */
export function HeaderActions({ className = "" }: { className?: string }) {
  const { t } = useLang();
  return (
    <div className={`items-center gap-2 ${className}`}>
      {ACTIONS.map((a) => (
        <Link key={a.id} href={a.href} className={`btn ${a.plate} min-h-11 whitespace-nowrap px-4 text-[0.95rem] tracking-[0.05em] lg:max-xl:px-3 lg:max-xl:text-[0.875rem]`}>
          {t.actions[a.id]}
        </Link>
      ))}
    </div>
  );
}

/**
 * Below 1024px: a slim steel bar fixed at the bottom. It steps aside while a form or the footer is
 * on screen. `--bar` in globals.css is its height: the heroes, the chat button and the cookie notice
 * leave that room. While a form is on screen <html> carries `data-form-on`, which also hides the
 * chat button (globals.css), so nothing sits over a field.
 */
export default function ActionBar() {
  const { t } = useLang();
  const [away, setAway] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const seen = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) seen.add(e.target);
          else seen.delete(e.target);
        }
        setAway(seen.size > 0);
        root.toggleAttribute("data-form-on", [...seen].some((el) => el.tagName !== "FOOTER"));
      },
      // a section counts once it has cleared the bar, so a sliver under the hero doesn't hide it
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll("#demos, #estudio, footer").forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.removeAttribute("data-form-on");
    };
  }, []);

  return (
    <nav
      aria-label={t.actions.label}
      data-away={away || undefined}
      className="action-bar fixed inset-x-0 bottom-0 z-40 border-t border-anvil bg-forge-2 lg:hidden"
    >
      <div className="mx-auto grid max-w-[40rem] grid-cols-2 gap-2 px-3 py-2">
        {ACTIONS.map((a) => (
          <Link key={a.id} href={a.href} className={`btn ${a.plate} min-h-11 whitespace-nowrap px-1 text-[clamp(0.82rem,3.9vw,1rem)] tracking-[0.03em]`}>
            {t.actions[a.id]}
          </Link>
        ))}
      </div>
    </nav>
  );
}
