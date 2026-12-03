// src/components/Loader.jsx
// First-visit intro, once per browser session (App skips it on later visits).
// The mascot "draws itself in": the Whiteboard line version wipes in left to right like a pen
// stroke, then the version for the style this visit opens in is revealed over it.
// prefers-reduced-motion: the finished mascot simply fades in.
import { motion, useReducedMotion } from 'framer-motion';
import { useStyleEngine } from '../theme/StyleContext';
import { mascotImg } from '../data/assets';

const ring = {
  border: 'var(--border-w) solid rgb(var(--line))',
  boxShadow: 'var(--card-shadow)',
  background: 'rgb(var(--card))',
};

export default function Loader() {
  const { active, styles } = useStyleEngine();
  const reduce = useReducedMotion();
  const finalId = active === 'whiteboard' ? 'cel' : active;

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center bg-bg text-ink"
      style={{ zIndex: 9997 }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      role="status"
      aria-live="polite"
    >
      <div className="relative mb-6 h-40 w-40 overflow-hidden rounded-full sm:h-48 sm:w-48" style={ring}>
        {!reduce && (
          <motion.img
            src={mascotImg('whiteboard')}
            alt=""
            className="absolute inset-0 h-full w-full object-contain"
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            animate={{ clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: 0.75, ease: 'easeInOut' }}
          />
        )}
        <motion.img
          src={mascotImg(finalId)}
          alt=""
          className="absolute inset-0 h-full w-full object-contain"
          initial={reduce ? { opacity: 0 } : { clipPath: 'circle(0% at 50% 45%)' }}
          animate={reduce ? { opacity: 1 } : { clipPath: 'circle(75% at 50% 45%)' }}
          transition={reduce ? { duration: 0.3 } : { delay: 0.85, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
        {!reduce && (
          <motion.span
            aria-hidden="true"
            className="absolute top-0 h-full w-[3px] bg-accent"
            initial={{ left: '0%', opacity: 1 }}
            animate={{ left: '100%', opacity: [1, 1, 0] }}
            transition={{ duration: 0.75, ease: 'easeInOut' }}
          />
        )}
      </div>

      <motion.p
        className="t-h2"
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reduce ? 0 : 0.5, duration: 0.5 }}
      >
        Bringing Ideas to Motion.
      </motion.p>
      <p className="mt-3 text-sm text-muted">Opening in {styles[active].name} style</p>
    </motion.div>
  );
}
