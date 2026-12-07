"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { JoyaSong } from "@/data/joyaOculta";
import { useLang } from "@/lib/i18n";
import { Check, Copy, Instagram } from "../icons";

type Phase = "closed" | "loading" | "ready" | "unsupported" | "error";
export type ShareForced = "open" | "ready" | "unsupported" | "error";

const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * "Compartir en historia": the song of the week as an Instagram story, in two taps.
 * Tap 1 copies the Spotify link (the clipboard needs a tap), loads the story image made at
 * build time (/joya/story/<lang>, see app/joya/story/[lang]/route.tsx) and opens a panel
 * with three steps. Tap 2 hands the image to the phone's share menu with its own fresh tap:
 * Safari refuses `navigator.share()` once async work has used up the tap, so the two never
 * share one. Websites can't attach a link to a story (Meta's Sharing to Stories is for
 * native apps only), so the visitor pastes the link with Instagram's link sticker.
 * Where files can't be shared (desktop, in-app browsers) the panel shows the image to
 * press and hold, a download link and the copy button instead.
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
  const [copied, setCopied] = useState<"ok" | "fail" | null>(forced ? "ok" : null);
  const file = useRef<File | null>(null);

  const url = `/joya/story/${lang}?v=${from}`;
  const name = `joya-de-la-semana-${slug(song.title)}.png`;
  const open = phase !== "closed";
  const alt = t.joya.storyAlt.replace("{title}", song.title).replace("{artist}", artist);

  const copy = () => {
    if (!song.spotify || !navigator.clipboard) {
      setCopied("fail");
      return;
    }
    navigator.clipboard.writeText(song.spotify).then(
      () => setCopied("ok"),
      () => setCopied("fail"),
    );
  };

  const load = async () => {
    setPhase("loading");
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(String(res.status));
      const f = new File([await res.blob()], name, { type: "image/png" });
      file.current = f;
      const can = typeof navigator.canShare === "function" && navigator.canShare({ files: [f] });
      setPhase(can ? "ready" : "unsupported");
    } catch {
      setPhase("error");
    }
  };

  // tap 1: copy the link and get the image ready (or close the panel)
  const toggle = () => {
    if (open) {
      setPhase("closed");
      return;
    }
    copy();
    void load();
  };

  // tap 2: the phone's share menu, with this tap's own activation
  const share = async () => {
    const f = file.current;
    if (!f) return;
    try {
      await navigator.share({ files: [f] });
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return; // closed the menu
      setPhase("unsupported");
    }
  };

  const step = (n: number, done: boolean) => (
    <span className={`readout w-7 shrink-0 pt-0.5 text-[0.7rem] ${done ? "text-glow" : "text-steel"}`}>
      {String(n).padStart(2, "0")}
    </span>
  );

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        {children}
        <button
          type="button"
          onClick={toggle}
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

          <ol className="mt-4">
            {song.spotify && (
              <li className="flex gap-3 border-t border-iron/15 py-3">
                {step(1, copied === "ok")}
                <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-2 text-[0.95rem] leading-snug text-iron/85">
                  {copied === "ok" ? (
                    <>
                      <span>{t.joya.shareStep1}</span>
                      <Check className="size-4 text-glow" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>{t.joya.shareStep1Manual}</span>
                      <button type="button" onClick={copy} className="btn btn-steel min-h-11 px-4 text-[0.95rem]">
                        <Copy className="size-4 text-ember" />
                        {t.joya.copyLink}
                      </button>
                    </>
                  )}
                </div>
              </li>
            )}

            <li className="flex gap-3 border-t border-iron/15 py-3">
              {step(2, false)}
              <div className="min-w-0 flex-1 text-[0.95rem] leading-snug text-iron/85">
                {phase === "unsupported" ? (
                  <>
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
                  </>
                ) : (
                  <>
                    <p>{t.joya.shareStep2}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      {phase === "error" ? (
                        <>
                          <span role="status" className="readout text-[0.66rem] text-steel">
                            {t.joya.shareError}
                          </span>
                          <button type="button" onClick={() => void load()} className="btn btn-steel min-h-11 px-4 text-[0.95rem]">
                            {t.joya.retry}
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => void share()}
                          aria-disabled={phase !== "ready"}
                          disabled={phase !== "ready"}
                          className="btn btn-hot min-h-11 max-w-full px-4 text-[0.95rem] disabled:pointer-events-none disabled:opacity-60"
                        >
                          <Instagram className="size-5" />
                          {phase === "ready" ? t.joya.shareImage : t.joya.preparing}
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            </li>

            <li className="flex gap-3 border-t border-iron/15 py-3">
              {step(3, false)}
              <p className="min-w-0 flex-1 text-[0.95rem] leading-snug text-iron/85">{t.joya.shareStep3}</p>
            </li>
          </ol>
          <p role="status" className="sr-only">
            {phase === "ready" ? t.joya.shareImage : phase === "loading" ? t.joya.preparing : ""}
          </p>
        </div>
      )}
    </>
  );
}
