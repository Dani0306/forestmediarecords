"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { joyaLive, joyaOculta } from "@/data/joyaOculta";
import { useLang, useNow } from "@/lib/i18n";
import { ArrowLeft, ArrowRight } from "./icons";
import SiteFooter from "./SiteFooter";
import SiteNav from "./SiteNav";

/** The address the visitor asked for, read on the client only (the server renders no path, so nothing mismatches). */
const noop = () => () => {};
function useAskedPath() {
  const raw = useSyncExternalStore(noop, () => window.location.pathname, () => "");
  let path = raw;
  try {
    path = decodeURI(raw);
  } catch {
    /* a broken escape: show it as typed */
  }
  return path.length > 42 ? `${path.slice(0, 41)}…` : path;
}

/**
 * The 404: "Pista no encontrada". A record turns with the needle parked in its last groove,
 * the missing page is the track that isn't on it (cold: nothing is happening here), and the
 * way back is the tracklist, in the page's own order. One hot button goes home. Motion: the
 * needle drops once, the record turns at 33⅓ rpm; both rest under reduced motion.
 */
export default function NotFoundPage() {
  const { t } = useLang();
  const path = useAskedPath();
  // the Joya link appears once the week's song is out (slow clock, build time first)
  const now = useNow(60_000) ?? Number(process.env.BUILD_TIME);
  const n = t.notFound;

  const tracks = [
    { href: "/#agenda", label: t.nav.agenda },
    { href: "/#artistas", label: t.nav.artists },
    ...(joyaLive(joyaOculta, now) ? [{ href: "/#joya", label: t.nav.joya }] : []),
    { href: "/#estudio", label: t.nav.studio },
    { href: "/#demos", label: t.nav.demos },
  ];

  return (
    <>
      <SiteNav />
      <main id="main" className="overflow-x-clip pt-16">
        <section className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:py-16">
          {/* the record, its needle parked in the last groove */}
          <div aria-hidden="true" className="lg:col-span-5">
            <div className="nf-stage relative mx-auto aspect-square w-[74vw] max-w-[28rem] lg:mx-0 lg:w-[86%] lg:max-w-[28rem]">
              <span className="nf-spin absolute inset-0 block rounded-full">
                <span className="record-face relative block size-full rounded-full">
                  <span className="absolute inset-[31%] overflow-hidden rounded-full border-[3px] border-scale bg-forge-3">
                    <Image src="/brand/logo-512.webp" alt="" fill sizes="160px" className="scale-90 object-contain" />
                  </span>
                  <span className="absolute top-1/2 left-1/2 size-[3%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-forge" />
                </span>
              </span>
              <span className="record-sheen pointer-events-none absolute inset-0 rounded-full" />
              <span className="nf-arm" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h1 className="stencil drop text-[clamp(3.25rem,10vw,6rem)] [--wdth:68]">
              {n.title[0]}
              <br />
              {n.title[1]}
            </h1>
            <p data-heat="cold" className="readout mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.72rem] text-steel">
              <span aria-hidden="true" className="heat-bar h-1 w-10 shrink-0 rounded-full" />
              {n.code}
              {path && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="min-w-0 break-all text-iron/80">{path}</span>
                </>
              )}
            </p>
            <p className="mt-6 max-w-[32rem] text-[1.0625rem] leading-relaxed text-iron/80">{n.lede}</p>

            <div className="mt-8">
              <Link href="/" className="btn btn-hot">
                <ArrowLeft className="size-5" />
                {n.home}
              </Link>
            </div>

            <nav aria-label={n.pick} className="mt-12 max-w-[34rem]">
              <p className="stamp mb-3">{n.pick}</p>
              <ol className="border-t border-anvil">
                {tracks.map((tr, i) => (
                  <li key={tr.href} className="border-b border-anvil">
                    <Link href={tr.href} className="nf-track group flex min-h-12 items-center gap-4 py-2">
                      <span className="readout w-6 shrink-0 text-[0.62rem] text-steel">{String(i + 1).padStart(2, "0")}</span>
                      <span className="stencil flex-1 text-[1.35rem] leading-none text-iron/85 transition-colors [--wdth:82] group-hover:text-white-heat">
                        {tr.label}
                      </span>
                      <ArrowRight className="nf-arrow size-5 text-ember" />
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
