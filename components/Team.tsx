"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { teamClusters, teamMembers } from "@/data/team";
import { useLang } from "@/lib/i18n";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "./icons";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "Nuestro equipo": the page's closing section. Every person is a tab of the same
 * size on one rail (their touchmark, the smith's initials in a die, over their name),
 * grouped under area labels; the chosen one's role, facts and full bio fill the plate
 * below. The first person in `data/team.ts` (the founder) is selected on load, which is
 * their only priority. The rail scrolls sideways when it doesn't fit.
 */
export default function Team() {
  const { t, lang } = useLang();
  const members = teamMembers();
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ l: false, r: false });
  const rail = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const moved = useRef(false);

  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    setEdges({
      l: el.scrollLeft > 4,
      r: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  // keep the chosen tab in view by scrolling the rail only, never the page
  useEffect(() => {
    if (!moved.current) return;
    const el = rail.current;
    const tab = tabs.current[active];
    if (!el || !tab) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    el.scrollTo({
      left: tab.offsetLeft - (el.clientWidth - tab.offsetWidth) / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [active]);

  if (members.length === 0) return null;

  const n = members.length;
  const m = members[Math.min(active, n - 1)];
  const areas = new Set(members.map((x) => x.group)).size;
  const clusters = teamClusters(members);
  const bio = m.bio?.[lang] ?? [];

  const pick = (i: number, focus = false) => {
    const next = (i + n) % n;
    moved.current = true;
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  };

  const counter = (
    <div className="flex items-center justify-between gap-4">
      <p className="readout text-[0.7rem] text-steel">
        <span className="text-iron">{pad(active + 1)}</span> / {pad(n)}
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          aria-label={t.team.prev}
          onClick={() => pick(active - 1)}
          className="team-step"
        >
          <ArrowLeft className="size-5" />
        </button>
        <button
          type="button"
          aria-label={t.team.next}
          onClick={() => pick(active + 1)}
          className="team-step"
        >
          <ArrowRight className="size-5" />
        </button>
      </div>
    </div>
  );

  // phones: under the name, two across; desktop: down the plate's left column
  const facts = (
    <dl className="readout grid grid-cols-2 gap-x-6 text-[0.66rem] sm:grid-cols-3 lg:grid-cols-1">
      {m.facts.map(({ key, value }) => (
        <div
          key={key}
          className={`border-t border-iron/15 py-3 ${key === "areas" || key === "genres" ? "col-span-2 sm:col-span-3 lg:col-span-1" : ""}`}
        >
          <dt className="text-steel">{t.team.facts[key]}</dt>
          <dd className="mt-1 leading-relaxed text-iron">{value[lang]}</dd>
        </div>
      ))}
    </dl>
  );

  return (
    <section
      id="equipo"
      aria-labelledby="team-title"
      className="border-t border-anvil"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="team-title"
              className="stencil drop text-[clamp(3.5rem,11vw,6rem)] [--wdth:68]"
            >
              {t.team.title}
            </h2>
            <p className="readout mt-5 flex items-center gap-3 text-[0.72rem] text-iron/80">
              <span aria-hidden="true" className="h-px w-10 bg-iron/40" />
              {pad(n)} {t.team.people} · {pad(areas)} {t.team.areas}
            </p>
          </div>
          <p className="max-w-[32rem] text-[1.0625rem] leading-relaxed text-iron/80 lg:col-span-5">
            {t.team.intro}
          </p>
        </div>

        {/* the rail: one tab per person, the same size for everyone */}
        <div
          className="team-rail mt-12 lg:mt-16 px-16 md:px-0"
          data-l={edges.l || undefined}
          data-r={edges.r || undefined}
        >
          <div
            ref={rail}
            role="tablist"
            aria-label={t.team.list}
            onScroll={measure}
            onKeyDown={(e) => {
              const keys: Record<string, number> = {
                ArrowRight: active + 1,
                ArrowLeft: active - 1,
                Home: 0,
                End: n - 1,
              };
              if (!(e.key in keys)) return;
              e.preventDefault();
              pick(keys[e.key], true);
            }}
            className="relative -mx-4 flex snap-x snap-mandatory overflow-x-auto border-b border-anvil px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {clusters.map((c) => (
              <div
                role="presentation"
                key={`${c.group}-${c.members[0].key}`}
                className="team-cluster flex shrink-0 flex-col"
              >
                <p
                  aria-hidden="true"
                  className="stamp flex items-center gap-3 pr-6 pb-4 text-[0.6rem]"
                >
                  {t.team.groups[c.group]}
                  <span className="h-px min-w-4 flex-1 bg-anvil" />
                </p>
                <div role="presentation" className="flex">
                  {c.members.map((p) => {
                    const i = members.indexOf(p);
                    const on = i === active;
                    return (
                      <button
                        key={p.key}
                        ref={(el) => {
                          tabs.current[i] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`team-tab-${p.key}`}
                        aria-selected={on}
                        aria-controls="team-panel"
                        tabIndex={on ? 0 : -1}
                        onClick={() => pick(i)}
                        className="team-tab group relative flex w-[7.5rem] shrink-0 snap-start flex-col items-start gap-3 pt-1 pr-4 pb-5 text-left lg:w-32"
                      >
                        <span
                          aria-hidden="true"
                          className="touchmark stencil grid size-12 place-items-center text-[1.15rem]"
                        >
                          {p.mark}
                        </span>
                        <span className="team-tab-name stencil block text-[1.05rem] leading-[0.95] text-balance [--wdth:80] lg:text-[1.15rem]">
                          {p.name}
                          <span className="sr-only">
                            , {t.team.groups[p.group]}
                          </span>
                        </span>
                        <span aria-hidden="true" className="team-tab-heat" />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* the plate: the chosen person */}
        <div
          role="tabpanel"
          id="team-panel"
          aria-labelledby={`team-tab-${m.key}`}
          className="plate mt-8 grid grid-cols-1 overflow-clip rounded-[3px] border border-anvil lg:mt-10 lg:min-h-[30rem] lg:grid-cols-12"
        >
          <div className="flex flex-col gap-8 border-b border-anvil p-5 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0 lg:p-10">
            <div className="flex items-center gap-5 lg:flex-col lg:items-start lg:gap-6">
              <span
                key={m.key}
                aria-hidden="true"
                className="touchmark touchmark-lg is-hot team-strike stencil grid size-20 shrink-0 place-items-center text-[2rem] sm:size-24 sm:text-[2.4rem] lg:size-32 lg:text-[3.25rem]"
              >
                {m.mark}
              </span>
              <div>
                <p className="stamp text-iron/75">{t.team.groups[m.group]}</p>
                {m.tag && (
                  <p className="readout mt-2.5 inline-block rounded-[2px] border border-iron/25 px-2 py-1 text-[0.58rem] text-iron">
                    {t.team.tags[m.tag]}
                  </p>
                )}
              </div>
            </div>
            {m.facts.length > 0 && (
              <div
                key={m.key}
                className="team-swap hidden lg:-mt-2 lg:block lg:flex-1"
              >
                {facts}
              </div>
            )}
            <div className="hidden lg:block">{counter}</div>
          </div>

          <div
            key={m.key}
            className="team-swap min-w-0 p-5 sm:p-8 lg:col-span-8 lg:p-10"
          >
            <p className="readout text-[0.68rem] text-glow">{m.role[lang]}</p>
            <h3 className="stencil mt-3 text-[clamp(2.5rem,5vw,4rem)] break-words text-balance text-iron [--wdth:74]">
              {m.name}
            </h3>
            {(m.fullName || m.knownAs) && (
              <p className="readout mt-3 text-[0.66rem] text-steel">
                {m.fullName ?? `${t.team.knownAs} ${m.knownAs}`}
              </p>
            )}

            {m.facts.length > 0 && (
              <div className="mt-7 lg:hidden">{facts}</div>
            )}

            {bio.length > 0 ? (
              <div className="team-swap-bio mt-6 max-w-[68ch] space-y-4 text-[1rem] leading-relaxed text-iron/80">
                {bio.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            ) : (
              <p className="mt-6">
                <span className="readout inline-block rounded-[2px] border border-anvil px-2 py-1 text-[0.58rem] text-steel">
                  {t.team.soon}
                </span>
              </p>
            )}

            {m.link && (
              <a
                href={m.link.href}
                {...(m.link.kind === "channel"
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
                className="readout mt-5 inline-flex min-h-11 items-center gap-2 text-xs text-ember hover:text-white-heat"
              >
                {m.link.kind === "channel" ? t.team.toChannel : t.team.toRoster}
                <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>

          <div className="border-t border-anvil p-5 sm:px-8 lg:hidden">
            {counter}
          </div>
        </div>
      </div>
    </section>
  );
}
