"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { JoyaSong } from "@/data/joyaOculta";
import { useLang } from "@/lib/i18n";
import { Instagram } from "../icons";

/** closed: just the button. The rest open the panel under the action row. */
type Phase = "closed" | "loading" | "ready" | "unsupported" | "error";
export type ShareForced = "open" | "ready" | "unsupported" | "error";

const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Browsers that can hand files to the share menu (most phones; not Firefox, nor most in-app browsers). */
const canShareFiles = () => typeof navigator !== "undefined" && typeof navigator.canShare === "function";

/**
 * "Compartir en historia": the song of the week as an Instagram story, in one tap.
 * The story image (made at build time, /joya/story/<lang>, see app/joya/story/[lang]/route.tsx)
 * is loaded into memory as soon as the button comes into view, on browsers that can share
 * files, so the tap calls `navigator.share()` straight away: Safari refuses it once async work
 * has used up the tap. The phone's share menu opens with the image, and the visitor picks
 * Instagram → Historia. If the image isn't ready yet, the tap opens a small panel and
 * "Compartir imagen" is a second tap. Where files can't be shared (desktop browsers, in-app
 * browsers) the panel shows the image to press and hold, and a download link.
 * Websites can't attach a link to a story (Meta's Sharing to Stories is for native apps only).
 * `children` is the section's own action row; the share button joins its end.
 */
export default function ShareStory({
  song,
  artist,
  from,
  forced,
  children,
}: {
  song: JoyaSong;
  artist: string;
  from: string;
  forced?: ShareForced;
  children: React.ReactNode;
}) {
  const { t, lang } = useLang();
  const [phase, setPhase] = useState<Phase>(forced ? (forced === "open" ? "loading" : forced) : "closed");
  const file = useRef<File | null>(null);
  const loading = useRef<Promise<File | null> | null>(null);
  const button = useRef<HTMLButtonElement>(null);

  const url = `/joya/story/${lang}?v=${from}`;
  const name = `joya-de-la-semana-${slug(song.title)}.png`;
  const open = phase !== "closed";
  const alt = t.joya.storyAlt.replace("{title}", song.title).replace("{artist}", artist);

  /** Fetch the story once and keep it as a File; concurrent callers share the same request. */
  const load = useCallback(() => {
    if (file.current) return Promise.resolve(file.current);
    loading.current ??= fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.blob();
      })
      .then((blob) => (file.current = new File([blob], name, { type: "image/png" })))
      .catch(() => {
        loading.current = null;
        return null;
      });
    return loading.current;
  }, [url, name]);

  // get the image ready while the button is on screen, so the tap can share at once
  useEffect(() => {
    const el = button.current;
    if (forced || !el || !canShareFiles()) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        void load();
        io.disconnect();
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [forced, load]);

  const share = async (f: File) => {
    try {
      await navigator.share({ files: [f] });
      setPhase("closed");
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return; // closed the menu
      setPhase("unsupported");
    }
  };

  // the one tap: share now if the image is ready; otherwise open the panel and get it ready
  const onTap = () => {
    if (open) {
      setPhase("closed");
      return;
    }
    if (!canShareFiles()) {
      setPhase("unsupported");
      return;
    }
    const f = file.current;
    if (f && navigator.canShare({ files: [f] })) {
      void share(f);
      return;
    }
    setPhase("loading");
    void load().then((ready) => {
      if (!ready) setPhase("error");
      else setPhase(navigator.canShare({ files: [ready] }) ? "ready" : "unsupported");
    });
  };

  const retry = () => {
    setPhase("loading");
    void load().then((ready) => setPhase(ready ? "ready" : "error"));
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        {children}
        <button
          ref={button}
          type="button"
          onClick={onTap}
          aria-expanded={open}
          aria-controls="joya-share"
          className="btn btn-steel"
        >
          <Instagram className="size-5 text-ember" />
          {t.joya.share}
        </button>
      </div>

      {open && (
        <div id="joya-share" className="joya-share plate relative mt-5 max-w-[36rem] rounded-[3px] border border-anvil p-5 sm:p-6">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-anvil" />
          <p className="stencil text-[clamp(1.4rem,2.4vw,1.75rem)] leading-[0.95] text-iron [--wdth:80]">{t.joya.shareTitle}</p>

          {phase === "unsupported" ? (
            <div className="mt-4 border-t border-iron/15 pt-4 text-[0.95rem] leading-snug text-iron/85">
              <p>{t.joya.hold}</p>
              <div className="mt-3 flex flex-wrap items-end gap-4">
                <Image
                  src={url}
                  alt={alt}
                  width={1080}
                  height={1920}
                  unoptimized
                  className="w-28 rounded-[3px] border border-anvil"
                />
                <a href={url} download={name} className="btn btn-steel min-h-11 px-4 text-[0.95rem]">
                  {t.joya.download}
                </a>
              </div>
            </div>
          ) : (
            <div className="mt-4 border-t border-iron/15 pt-4 text-[0.95rem] leading-snug text-iron/85">
              <p>{t.joya.shareStep2}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {phase === "error" ? (
                  <>
                    <span role="status" className="readout text-[0.66rem] text-steel">
                      {t.joya.shareError}
                    </span>
                    <button type="button" onClick={retry} className="btn btn-steel min-h-11 px-4 text-[0.95rem]">
                      {t.joya.retry}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => file.current && void share(file.current)}
                    disabled={phase !== "ready"}
                    className="btn btn-hot min-h-11 max-w-full px-4 text-[0.95rem] disabled:pointer-events-none disabled:opacity-60"
                  >
                    <Instagram className="size-5" />
                    {phase === "ready" ? t.joya.shareImage : t.joya.preparing}
                  </button>
                )}
              </div>
            </div>
          )}
          <p role="status" className="sr-only">
            {phase === "ready" ? t.joya.shareImage : phase === "loading" ? t.joya.preparing : ""}
          </p>
        </div>
      )}
    </>
  );
}
