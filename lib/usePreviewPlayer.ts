"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

/**
 * One audio element for every song preview on the page ("La joya oculta",
 * "Lo más escuchado"): starting a clip anywhere stops the one before, so two
 * songs never play at once. Clips load only when played (`preload = "none"`)
 * and pause when the tab is hidden.
 *
 * `playing` is the key of the clip that is sounding, `failed` the key of the
 * last clip that could not load (cleared by the next play). `bar(key)` is a ref
 * for a progress line: while that key plays, its `transform` follows playback
 * (scaleX, compositor only, no re-render per frame).
 */
type State = { playing: string | null; failed: string | null };

const IDLE: State = { playing: null, failed: null };
let state: State = IDLE;
let audio: HTMLAudioElement | null = null;
let pending: string | null = null;
const listeners = new Set<() => void>();

function set(next: State) {
  state = next;
  listeners.forEach((l) => l());
}

function element() {
  if (audio) return audio;
  const a = new Audio();
  a.preload = "none";
  a.addEventListener("play", () => set({ playing: pending, failed: null }));
  a.addEventListener("pause", () => set({ ...state, playing: null }));
  a.addEventListener("ended", () => set({ ...state, playing: null }));
  a.addEventListener("error", () => set({ playing: null, failed: pending }));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) a.pause();
  });
  audio = a;
  return a;
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function usePreviewPlayer() {
  const { playing, failed } = useSyncExternalStore(subscribe, () => state, () => IDLE);
  const bars = useRef(new Map<string, HTMLElement>());

  // this component's progress line for the playing clip follows playback
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = () => {
      const a = audio;
      const el = bars.current.get(playing);
      if (a && el && a.duration) el.style.transform = `scaleX(${a.currentTime / a.duration})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  // a section that unmounts while its clip plays stops it
  useEffect(() => {
    const mine = bars.current;
    return () => {
      if (state.playing && mine.has(state.playing)) audio?.pause();
    };
  }, []);

  const toggle = useCallback((key: string, src: string) => {
    const a = element();
    if (state.playing === key) {
      a.pause();
      return;
    }
    pending = key;
    a.setAttribute("src", src);
    a.play().catch((err: unknown) => {
      // an interrupted play (another clip started) is not a failure
      if (err instanceof DOMException && err.name === "AbortError") return;
      set({ playing: null, failed: key });
    });
  }, []);

  const bar = useCallback(
    (key: string) => (el: HTMLElement | null) => {
      if (el) bars.current.set(key, el);
      else bars.current.delete(key);
    },
    [],
  );

  return { playing, failed, toggle, bar };
}
