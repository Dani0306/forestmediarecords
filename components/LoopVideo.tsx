"use client";

import { useEffect, useRef } from "react";

type Cut = { mp4: string; webm?: string; poster: string };

/** Where the tall cut plays: phones and upright tablets. */
const TALL = "(max-width: 1023px) and (orientation: portrait)";
const AV1 = 'video/webm; codecs="av01.0.08M.08"';

/**
 * A silent background loop: plays only while on screen and never under reduced motion (then it
 * rests on its poster). The AV1 WebM goes first; Safari and older iPhones take the MP4. With a
 * `tall` cut, phones and upright tablets get that one, and the poster is a picture behind the
 * video, because a video can only name one.
 */
export default function LoopVideo({ mp4, webm, poster, tall, className }: Cut & { tall?: Cut; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.05 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <>
      {tall && (
        <picture>
          <source media={TALL} srcSet={tall.poster} />
          <img src={poster} alt="" fetchPriority="high" className={className} />
        </picture>
      )}
      <video ref={ref} className={className} poster={tall ? undefined : poster} muted loop playsInline preload="auto" tabIndex={-1}>
        {tall?.webm && <source media={TALL} src={tall.webm} type={AV1} />}
        {tall && <source media={TALL} src={tall.mp4} type="video/mp4" />}
        {webm && <source src={webm} type={AV1} />}
        <source src={mp4} type="video/mp4" />
      </video>
    </>
  );
}
