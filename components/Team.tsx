"use client";

import { useId, useState } from "react";
import { teamGroups, teamMembers, type TeamMember } from "@/data/team";
import { useLang } from "@/lib/i18n";
import { ArrowDown, ArrowUpRight, Plus } from "./icons";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "Nuestro equipo": the workshop roll, the page's closing section. Every person is
 * struck into the plate with a touchmark (their initials in a die, the smith's mark).
 * Founders (`lead`) get a full steel plate; everyone else is a rule-separated row,
 * grouped by area, that opens to show their bio (one at a time). Content from
 * `data/team.ts`, which reads artists' and streamers' roles and bios from their own files.
 */
export default function Team() {
  const { t } = useLang();
  const [open, setOpen] = useState<string | null>(null);
  const members = teamMembers();
  if (members.length === 0) return null;

  const leads = members.filter((m) => m.lead);
  const groups = teamGroups(members.filter((m) => !m.lead));
  const areas = new Set(members.map((m) => m.group)).size;

  return (
    <section id="equipo" aria-labelledby="team-title" className="border-t border-anvil">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 id="team-title" className="stencil drop text-[clamp(3.5rem,11vw,6rem)] [--wdth:68]">
              {t.team.title}
            </h2>
            <p className="readout mt-5 flex items-center gap-3 text-[0.72rem] text-iron/80">
              <span aria-hidden="true" className="h-px w-10 bg-iron/40" />
              {pad(members.length)} {t.team.people} · {pad(areas)} {t.team.areas}
            </p>
          </div>
          <p className="max-w-[32rem] text-[1.0625rem] leading-relaxed text-iron/80 lg:col-span-5">{t.team.intro}</p>
        </div>

        {leads.length > 0 && (
          <div className={`mt-12 grid gap-4 lg:mt-16 ${leads.length > 1 ? "xl:grid-cols-2" : ""}`}>
            {leads.map((m) => (
              <LeadPlate key={m.key} m={m} wide={leads.length === 1} />
            ))}
          </div>
        )}

        <div className="mt-12 lg:mt-16">
          {groups.map(({ group, members: list }) => (
            <div key={group} className="grid grid-cols-1 border-t border-anvil lg:grid-cols-12 lg:gap-10">
              <div className="py-4 lg:col-span-3 lg:py-6">
                <div className="flex items-baseline justify-between lg:sticky lg:top-24 lg:block">
                  <h3 className="stamp text-iron/75">{t.team.groups[group]}</h3>
                  <p className="readout text-[0.68rem] text-steel lg:mt-2">{pad(list.length)}</p>
                </div>
              </div>
              <ul className="lg:col-span-9">
                {list.map((m) => (
                  <Row
                    key={m.key}
                    m={m}
                    open={open === m.key}
                    onToggle={() => setOpen((k) => (k === m.key ? null : m.key))}
                  />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeadPlate({ m, wide }: { m: TeamMember; wide: boolean }) {
  const { t, lang } = useLang();
  const [more, setMore] = useState(false);
  const id = useId();
  const bio = m.bio?.[lang] ?? [];
  const f = m.facts;
  const facts = [
    f?.born && { k: t.team.facts.born, v: f.born[lang] },
    f?.origin && { k: t.team.facts.origin, v: f.origin },
    f?.raised && { k: t.team.facts.raised, v: f.raised },
    f?.areas && { k: t.team.facts.areas, v: f.areas[lang].join(" · "), full: true },
  ].filter(Boolean) as { k: string; v: string; full?: boolean }[];

  return (
    <article
      aria-labelledby={`${id}-name`}
      className="team-lead plate relative grid grid-cols-1 overflow-clip rounded-[3px] border border-anvil lg:grid-cols-12"
    >
      <div
        className={`flex items-center gap-5 border-b border-anvil p-5 sm:p-8 lg:flex-col lg:items-start lg:justify-between lg:border-r lg:border-b-0 lg:p-10 ${wide ? "lg:col-span-4" : "lg:col-span-5"}`}
      >
        <span
          aria-hidden="true"
          className="touchmark touchmark-lg stencil grid size-[5.5rem] shrink-0 place-items-center text-[2.4rem] sm:size-28 sm:text-[3rem] lg:size-40 lg:text-[4.5rem]"
        >
          {m.mark}
        </span>
        {m.knownAs && (
          <p className="min-w-0">
            <span className="readout block text-[0.62rem] text-steel">{t.team.knownAs}</span>
            <span className="stencil mt-1.5 block text-[clamp(1.6rem,3vw,2.35rem)] leading-[0.95] text-iron [--wdth:80]">
              {m.knownAs}
            </span>
          </p>
        )}
      </div>

      <div className={`p-5 sm:p-8 lg:p-10 ${wide ? "lg:col-span-8" : "lg:col-span-7"}`}>
        <p className="readout text-[0.68rem] text-glow">{m.role[lang]}</p>
        <h3
          id={`${id}-name`}
          className="stencil mt-3 text-[clamp(2.5rem,6vw,4.5rem)] text-balance text-iron [--wdth:74]"
        >
          {m.name}
        </h3>

        {facts.length > 0 && (
          <dl className="readout mt-7 grid grid-cols-2 gap-x-6 text-[0.66rem] sm:grid-cols-3">
            {facts.map(({ k, v, full }) => (
              <div key={k} className={`border-t border-iron/15 py-3 ${full ? "col-span-2 sm:col-span-3" : ""}`}>
                <dt className="text-steel">{k}</dt>
                <dd className="mt-1 text-iron">{v}</dd>
              </div>
            ))}
          </dl>
        )}

        {bio.length > 0 ? (
          <div className="mt-6 max-w-[40rem]">
            <p className="text-[1.0625rem] leading-relaxed text-iron/85">{bio[0]}</p>
            {bio.length > 1 && (
              <>
                <div id={`${id}-more`} className={`team-panel ${more ? "is-open" : ""}`} inert={!more}>
                  <div className="min-h-0 overflow-hidden">
                    <div className="team-bio space-y-4 pt-4 text-[1rem] leading-relaxed text-iron/80">
                      {bio.slice(1).map((p) => (
                        <p key={p.slice(0, 24)}>{p}</p>
                      ))}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  aria-expanded={more}
                  aria-controls={`${id}-more`}
                  onClick={() => setMore((v) => !v)}
                  className="readout mt-3 inline-flex min-h-11 items-center gap-2 text-xs text-ember hover:text-white-heat"
                >
                  {more ? t.team.readLess : t.team.readMore}
                  <ArrowDown className={`size-4 transition-transform duration-300 ${more ? "rotate-180" : ""}`} />
                </button>
              </>
            )}
          </div>
        ) : (
          <p className="mt-6">
            <SoonTag />
          </p>
        )}
      </div>
    </article>
  );
}

function Row({ m, open, onToggle }: { m: TeamMember; open: boolean; onToggle: () => void }) {
  const { t, lang } = useLang();
  const id = useId();
  const bio = m.bio?.[lang] ?? [];
  const hasBio = bio.length > 0;

  const head = (
    <>
      <span
        aria-hidden="true"
        className="touchmark stencil grid size-13 shrink-0 place-items-center text-[1.3rem] sm:size-14 sm:text-[1.45rem]"
      >
        {m.mark}
      </span>
      <span className="min-w-0 flex-1 sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,17rem)] sm:items-center sm:gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,21rem)]">
        <span className="block min-w-0">
          <span className="team-name stencil block text-[clamp(1.6rem,3vw,2.35rem)] leading-[0.95] break-words [--wdth:80]">
            {m.name}
          </span>
          {m.fullName && <span className="readout mt-1.5 block text-[0.62rem] text-steel">{m.fullName}</span>}
        </span>
        <span className="mt-2 block text-[0.95rem] leading-snug text-iron/75 sm:mt-0">
          {m.role[lang]}
          {!hasBio && (
            <span className="mt-2 block">
              <SoonTag />
            </span>
          )}
        </span>
      </span>
    </>
  );

  if (!hasBio) {
    return (
      <li className="team-row is-cold border-b border-anvil last:border-b-0">
        <h4 className="flex items-center gap-4 py-5 sm:gap-6 sm:px-4">{head}</h4>
      </li>
    );
  }

  return (
    <li className={`team-row border-b border-anvil last:border-b-0 ${open ? "is-open" : ""}`}>
      <h4>
        <button
          type="button"
          id={`${id}-head`}
          aria-expanded={open}
          aria-controls={`${id}-bio`}
          onClick={onToggle}
          className="team-head flex w-full cursor-pointer items-center gap-4 py-5 text-left sm:gap-6 sm:px-4"
        >
          {head}
          <span className="team-toggle grid size-11 shrink-0 place-items-center rounded-[3px] border">
            <Plus className="size-5" />
          </span>
        </button>
      </h4>
      <div
        id={`${id}-bio`}
        role="region"
        aria-labelledby={`${id}-head`}
        className={`team-panel ${open ? "is-open" : ""}`}
        inert={!open}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="team-bio pb-8 sm:pr-4 sm:pl-24">
            <div className="max-w-[68ch] space-y-4 text-[1rem] leading-relaxed text-iron/80">
              {bio.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            {m.link && (
              <a
                href={m.link.href}
                {...(m.link.kind === "channel" ? { target: "_blank", rel: "noreferrer" } : {})}
                className="readout mt-4 inline-flex min-h-11 items-center gap-2 text-xs text-ember hover:text-white-heat"
              >
                {m.link.kind === "channel" ? t.team.toChannel : t.team.toRoster}
                <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

function SoonTag() {
  const { t } = useLang();
  return (
    <span className="readout inline-block rounded-[2px] border border-anvil px-2 py-1 text-[0.58rem] text-steel">
      {t.team.soon}
    </span>
  );
}
