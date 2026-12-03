// src/components/LoopVideo.jsx
// A short silent clip that loops like a GIF while it is on screen and pauses when scrolled away
// (Dec 3, 2026, for the Raf & Tre turnarounds). With preload="none" it downloads nothing until it first plays.
// With reduced motion it never plays on its own: the poster shows, with controls to play it.
import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function LoopVideo({ src, poster, label }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) v.play?.().catch(() => {});
        else v.pause?.();
      },
      { threshold: [0, 0.35] },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <video controlsList="nodownload"
      ref={ref}
      className="block aspect-square h-auto w-full bg-[#d8d8d8] object-contain"
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      controls={reduce}
      aria-label={`${label} (silent looping video)`}
    />
  );
}
