// Hover-to-play for silent preview clips (owner-approved recommendation, Dec 1, 2026).
// Plays a muted clip while a pointer hovers (or the card has keyboard focus) and rewinds on leave.
// Skipped on touch-only screens and when the visitor prefers reduced motion, so nothing autoplays
// for them; the still image stays in place.
import { useEffect, useRef, useState } from 'react';

const canHoverPlay = () => {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export default function useHoverPlay({ rewind = true } = {}) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const [enabled] = useState(canHoverPlay);
  const startedByHover = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || !enabled) return;
    if (active) {
      if (!v.paused) return; // already playing (e.g. started with its own controls)
      startedByHover.current = true;
      if (rewind) v.currentTime = 0;
      v.play().catch(() => {});
    } else if (startedByHover.current) {
      startedByHover.current = false;
      v.pause();
      if (rewind) v.currentTime = 0;
    }
  }, [active, enabled, rewind]);

  const handlers = enabled
    ? {
        onMouseEnter: () => setActive(true),
        onMouseLeave: () => setActive(false),
        onFocus: () => setActive(true),
        onBlur: () => setActive(false),
      }
    : {};

  return { ref, active: enabled && active, enabled, handlers };
}
