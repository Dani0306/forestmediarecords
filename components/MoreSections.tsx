"use client";

import { useEffect } from "react";
import { hasSupport } from "@/data/support";
import { useLang } from "@/lib/i18n";
import { Plus } from "./icons";
import Support from "./Support";
import Team from "./Team";

/** One folded row: a `<details>` whose title is the section's heading. */
function Fold({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <details id={id} className="fold group border-t border-anvil">
      <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <span className="mx-auto flex min-h-24 max-w-[1440px] items-center justify-between gap-6 px-4 py-6 sm:px-6 lg:min-h-32 lg:px-10">
          <h2 className="stencil text-[clamp(2rem,6vw,3.5rem)] leading-[0.9] text-iron transition-colors [--wdth:72] group-hover:text-white-heat">
            {title}
          </h2>
          <Plus className="size-7 shrink-0 text-ember transition-transform duration-300 ease-[var(--ease-hammer)] group-open:rotate-45 motion-reduce:transition-none" />
        </span>
      </summary>
      {children}
    </details>
  );
}

const ROWS = ["equipo", "apoyar"];

/**
 * The end of the home, folded: "Nuestro equipo" and "Apoya a Forest". Closed by default; any link to
 * `#equipo` or `#apoyar` opens its row and brings it into view. Next's `Link` changes the address
 * without a `hashchange`, and a second click on the same link changes nothing at all, so clicks are
 * watched too.
 */
export default function MoreSections() {
  const { t } = useLang();

  useEffect(() => {
    const open = (hash: string) => {
      const id = hash.replace("#", "");
      const row = ROWS.includes(id) ? document.getElementById(id) : null;
      if (!(row instanceof HTMLDetailsElement)) return;
      // no unfolding while the page travels to it: the target must have its full height
      row.dataset.instant = "";
      row.open = true;
      requestAnimationFrame(() => {
        row.scrollIntoView({ block: "start" });
        requestAnimationFrame(() => delete row.dataset.instant);
      });
    };
    const onHash = () => open(window.location.hash);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement) || a.pathname !== window.location.pathname) return;
      if (ROWS.includes(a.hash.slice(1))) window.setTimeout(() => open(a.hash), 0);
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <>
      <Fold id="equipo" title={t.team.title}>
        <Team />
      </Fold>
      {hasSupport && (
        <Fold id="apoyar" title={t.support.title}>
          <Support />
        </Fold>
      )}
    </>
  );
}
