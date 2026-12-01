// Home hero: the main hoodie mascot plus a small badge that cycles through the mascot drawn in the ten
// site styles (owner request, Dec 1, 2026).
//  - Idle: the badge cross-fades through the ten styles. It pauses on hover/focus, when the tab is
//    hidden, when the pause button is used (WCAG 2.2.2), and never starts for prefers-reduced-motion.
//  - Hover or keyboard focus (desktop): the badge lands on the current page style and grows out with a
//    reveal (circular by default, stepped for Pixel Art, a left-to-right wipe for Whiteboard).
//  - Click: that style's mascot swaps into the big frame and the main mascot drops into the badge;
//    click again to swap back. Touch screens: first tap reveals, second tap swaps.
//  - The swap is not remembered: every visit to Home starts with the main mascot.
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useStyleEngine } from '../theme/StyleContext';

const MAIN = {
  src: '/rt-mascot.webp',
  alt: 'RT.Animation mascot: an illustrated character with short locks, glasses, a goatee, a black hoodie and gold-trimmed RT. headphones',
};
const CYCLE_MS = 2600;

const styleImg = (id, size = 'full') => `/mascots/${id}${size === 'thumb' ? '.thumb' : ''}.webp`;

// Reveal shapes per style; everything else gets the circular reveal.
function revealFor(id) {
  if (id === 'pixel') {
    return {
      initial: { clipPath: 'circle(0% at 50% 50%)' },
      animate: { clipPath: 'circle(75% at 50% 50%)' },
      transition: { duration: 0.5, ease: (t) => Math.ceil(t * 6) / 6 },
    };
  }
  if (id === 'whiteboard') {
    return {
      initial: { clipPath: 'inset(0 100% 0 0)' },
      animate: { clipPath: 'inset(0 0% 0 0)' },
      transition: { duration: 0.55, ease: 'easeInOut' },
    };
  }
  return {
    initial: { clipPath: 'circle(0% at 30% 70%)' },
    animate: { clipPath: 'circle(80% at 30% 70%)' },
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  };
}

export default function HeroMascot({ frame }) {
  const { styles, order, active } = useStyleEngine();
  const reduceMotion = useReducedMotion();
  const [swapped, setSwapped] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [idx, setIdx] = useState(() => Math.max(0, order.indexOf(active)));
  const [noHover, setNoHover] = useState(false);
  const badgeRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia('(hover: none)');
    const set = () => setNoHover(mq.matches);
    set();
    mq.addEventListener?.('change', set);
    return () => mq.removeEventListener?.('change', set);
  }, []);

  // Warm the cache so the cycle and the reveal never flash blank.
  useEffect(() => {
    order.forEach((id) => {
      const a = new Image();
      a.src = styleImg(id, 'thumb');
      const b = new Image();
      b.src = styleImg(id);
    });
  }, [order]);

  const cycling = !reduceMotion && !paused && !revealed && !swapped;
  useEffect(() => {
    if (!cycling) return undefined;
    const t = setInterval(() => {
      if (document.hidden) return;
      setIdx((i) => (i + 1) % order.length);
    }, CYCLE_MS);
    return () => clearInterval(t);
  }, [cycling, order.length]);

  // On touch screens, tapping anywhere else closes the reveal.
  useEffect(() => {
    if (!revealed || !noHover) return undefined;
    const close = (e) => {
      if (badgeRef.current && !badgeRef.current.contains(e.target)) setRevealed(false);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [revealed, noHover]);

  const styleName = styles[active]?.name || '';
  const cycleId = order[idx] || active;
  const big = swapped
    ? { src: styleImg(active), alt: `RT.Animation mascot drawn in the ${styleName} style`, key: `style-${active}`, contain: true }
    : { ...MAIN, key: 'main', contain: false };

  let badge;
  if (swapped) badge = { src: MAIN.src, key: 'main', contain: false };
  else if (revealed) badge = { src: styleImg(active), key: `reveal-${active}`, contain: true, reveal: true };
  else badge = { src: styleImg(cycleId, 'thumb'), key: `cycle-${cycleId}`, contain: true };

  const onBadgeClick = () => {
    if (noHover && !revealed && !swapped) {
      setRevealed(true);
      return;
    }
    setSwapped((s) => !s);
    setRevealed(false);
  };

  const label = swapped
    ? 'Swap back to the main RT.Animation mascot'
    : noHover && !revealed
      ? `Show the mascot in this page's style (${styleName})`
      : `Swap the ${styleName} version of the mascot into the main picture`;

  const rv = revealFor(active);

  return (
    <>
      <div className="art-frame px-art relative aspect-square overflow-hidden rounded-full" style={frame}>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.img
            key={big.key}
            src={big.src}
            alt={big.alt}
            width="800"
            height="800"
            className={`absolute inset-0 h-full w-full ${big.contain ? 'object-contain p-[4%]' : 'object-cover'}`}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.6, x: '-30%', y: '30%' }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
            transition={{ duration: reduceMotion ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
      </div>

      <motion.div
        ref={badgeRef}
        className="absolute -bottom-5 -left-5 z-10 h-24 w-24 origin-bottom-left sm:h-28 sm:w-28"
        animate={reduceMotion ? {} : { y: revealed ? 0 : [0, -8, 0], scale: revealed ? 1.55 : 1 }}
        transition={{
          y: { repeat: revealed ? 0 : Infinity, duration: 4, ease: 'easeInOut' },
          scale: { type: 'spring', stiffness: 260, damping: 20 },
        }}
        onHoverStart={() => !noHover && setRevealed(true)}
        onHoverEnd={() => !noHover && setRevealed(false)}
      >
        <button
          type="button"
          onClick={onBadgeClick}
          onFocus={() => !noHover && setRevealed(true)}
          onBlur={() => !noHover && setRevealed(false)}
          aria-label={label}
          aria-pressed={swapped}
          title={swapped ? 'Swap back' : `${styleName}: click to swap`}
          className="relative block h-full w-full overflow-hidden rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          style={frame}
        >
          <AnimatePresence initial={false}>
            <motion.img
              key={badge.key}
              src={badge.src}
              alt=""
              width="160"
              height="160"
              className={`absolute inset-0 h-full w-full ${badge.contain ? 'object-contain' : 'object-cover'}`}
              initial={badge.reveal && !reduceMotion ? { opacity: 1, ...rv.initial } : { opacity: 0 }}
              animate={badge.reveal && !reduceMotion ? { opacity: 1, ...rv.animate } : { opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={badge.reveal && !reduceMotion ? rv.transition : { duration: 0.6 }}
            />
          </AnimatePresence>
        </button>

      </motion.div>

      {!reduceMotion && !swapped && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play the mascot style slideshow' : 'Pause the mascot style slideshow'}
          aria-pressed={paused}
          className="absolute -bottom-6 left-[3.9rem] z-20 grid h-7 w-7 sm:left-[4.7rem] place-items-center rounded-full border-[length:var(--border-w)] border-line bg-card text-[10px] leading-none shadow"
        >
          <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
        </button>
      )}

      <span className="sr-only" aria-live="polite">
        {swapped ? `Main picture now shows the ${styleName} style.` : ''}
      </span>
    </>
  );
}
