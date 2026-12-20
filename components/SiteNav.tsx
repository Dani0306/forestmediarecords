"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { hasSupport } from "@/data/support";
import { useLang } from "@/lib/i18n";
import { useHomeSections } from "@/lib/homeSections";
import type { Lang } from "@/lib/dictionary";
import { ArrowDown, Close, Menu } from "./icons";
import ActionBar, { HeaderActions } from "./QuickActions";

export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={`readout flex text-[0.75rem] ${className}`}
    >
      {(["es", "en"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className="min-h-11 min-w-11 border border-anvil px-2.5 text-steel transition-colors first:rounded-l-[3px] last:-ml-px last:rounded-r-[3px] hover:text-iron aria-pressed:border-ember aria-pressed:bg-ember aria-pressed:text-scale"
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

const LINK =
  "stencil relative flex h-11 items-center gap-2 whitespace-nowrap px-2.5 text-[1.05rem] tracking-[0.06em] text-iron/80 transition-colors [--wdth:84] after:absolute after:inset-x-2.5 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-ember after:transition-transform after:duration-300 hover:text-white-heat hover:after:scale-x-100 xl:px-3 xl:after:inset-x-3";

/** "Más": the folded rows at the end of the home. Closes on Escape, a click outside, a choice, or tabbing away. */
function More({ links }: { links: { href: string; label: string }[] }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <li
      ref={root}
      className="relative"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button ref={button} type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)} className={LINK}>
        {t.nav.more}
        <ArrowDown className={`size-3.5 text-ember transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
      </button>
      <ul
        id={id}
        hidden={!open}
        className="absolute right-0 top-full mt-2 w-52 overflow-hidden rounded-[3px] border border-anvil bg-forge-2 shadow-[0_24px_60px_-30px_rgb(0_0_0/0.9)]"
      >
        {links.map((l) => (
          <li key={l.href} className="border-b border-anvil last:border-b-0">
            <Link
              href={l.href}
              onClick={() => setOpen(false)}
              className="stencil flex min-h-12 items-center px-4 text-[1.2rem] text-iron [--wdth:80] hover:bg-forge-3 hover:text-white-heat"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

/** The header, plus the phone's fixed bar with the two actions (components/QuickActions.tsx). */
export default function SiteNav() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const on = useHomeSections();

  const links = [
    { href: "/#artistas", label: t.nav.artists },
    ...(on.agenda ? [{ href: "/#agenda", label: t.nav.agenda }] : []),
    ...(on.joya ? [{ href: "/#joya", label: t.nav.joya }] : []),
  ];
  const more = [
    { href: "/#equipo", label: t.nav.team },
    ...(hasSupport ? [{ href: "/#apoyar", label: t.nav.support }] : []),
  ];
  // the phone menu: the two actions first, then everything else with nothing tucked away
  const menu = [
    { href: "/#demos", label: t.actions.music, hot: true },
    { href: "/#estudio", label: t.actions.studio, hot: true },
    ...[...links, ...more].map((l) => ({ ...l, hot: false })),
  ];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-anvil bg-forge">
        <a
          href="#main"
          className="readout absolute left-4 top-2 z-10 -translate-y-24 bg-ember px-3 py-2 text-xs text-scale focus:translate-y-0"
        >
          {t.skip}
        </a>
        <nav className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-4 lg:max-xl:gap-4 sm:px-6 lg:px-10">
          <Link
            href="/"
            aria-label={t.nav.home}
            className="group flex shrink-0 items-center gap-3"
          >
            <Image
              src="/brand/logo-512.webp"
              alt=""
              width={40}
              height={40}
              className="size-10 group-hover:spin-slow"
              fetchPriority="high"
            />
            <span className="flex items-baseline gap-2">
              <span className="stencil text-[1.6rem] [--wdth:72]">Forest</span>
              <span className="readout sm:hidden text-[0.625rem] text-steel inline">
                MD
              </span>
              <span className="readout hidden text-[0.625rem] text-steel sm:inline lg:max-xl:hidden">
                Media Récords
              </span>
            </span>
          </Link>

          <ul className="ml-auto hidden items-center lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={LINK}>
                  {l.label}
                </Link>
              </li>
            ))}
            <More links={more} />
          </ul>

          <div className="ml-auto flex items-center gap-3 lg:ml-0">
            <LangSwitch className="hidden sm:flex" />
            <HeaderActions className="hidden lg:flex" />
            <button
              type="button"
              className="btn btn-steel min-h-11 px-3 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Menu />
              <span className="sr-only">{t.nav.menu}</span>
            </button>
          </div>
        </nav>

        {open && (
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
            className="fixed inset-0 z-50 flex flex-col bg-forge px-4 pb-8 pt-4 sm:px-6 lg:hidden"
          >
            <div className="flex h-12 items-center justify-between">
              <LangSwitch />
              <button
                type="button"
                className="btn btn-steel min-h-11 px-3"
                onClick={() => setOpen(false)}
                autoFocus
              >
                <Close />
                <span className="sr-only">{t.nav.close}</span>
              </button>
            </div>
            <ul className="mt-6 flex flex-col overflow-y-auto overscroll-contain">
              {menu.map((l) => (
                <li key={l.href} className="border-b border-anvil">
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-baseline py-3.5 hover:text-white-heat ${l.hot ? "text-ember" : "text-iron"}`}
                  >
                    <span className="stencil text-[clamp(1.9rem,9vw,2.5rem)] leading-none [--wdth:76]">
                      {l.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="readout mt-auto pt-6 text-xs text-steel">
              Medellín · Colombia
            </p>
          </div>
        )}
      </header>
      <ActionBar />
    </>
  );
}
