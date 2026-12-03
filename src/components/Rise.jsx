// src/components/Rise.jsx
// Staggered entrance (Dec 3, 2026): items slide up and fade in one after another as they scroll
// into view, once. `index` sets the order; the delay restarts every `perRow` items so a row
// arrives together and long lists never wait. Reduced motion: a quick fade only.
// Wraps the card INSIDE its list item, so per-style tilts on the list item keep working.
//
// Visibility is checked against the item's position on every scroll frame (not only when it
// crosses the screen edge), so items that a fast jump skips past (End key, scrollbar drag, a link
// to further down the page) still appear: anything on screen or already above it is shown.
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function Rise({ index = 0, perRow = 3, className = 'h-full', children }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (shown) return undefined;
    let frame = 0;
    const check = () => {
      frame = 0;
      const el = ref.current;
      if (el && el.getBoundingClientRect().top < window.innerHeight * 0.92) setShown(true);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [shown]);

  const delay = reduce ? 0 : (index % perRow) * 0.09;
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
      animate={shown ? (reduce ? { opacity: 1 } : { opacity: 1, y: 0 }) : undefined}
      transition={reduce ? { duration: 0.15 } : { type: 'spring', stiffness: 260, damping: 26, delay }}
    >
      {children}
    </motion.div>
  );
}
