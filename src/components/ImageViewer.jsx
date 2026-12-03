// src/components/ImageViewer.jsx
// Full-screen, in-page image viewer (Dec 3, 2026): clicking an image opens it here instead of a new
// tab. Any element with data-viewer-src (and optional data-viewer-caption) on the page joins the set,
// in page order, so arrows and swipes step through every viewable image on that page.
// Close: X button, Esc, or a click/tap outside the image. Center pop-in; a plain fade with reduced motion.
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const ViewerContext = createContext(() => {});
export const useImageViewer = () => useContext(ViewerContext);

function collect() {
  return Array.from(document.querySelectorAll('[data-viewer-src]')).map((el) => ({
    src: el.getAttribute('data-viewer-src'),
    caption: el.getAttribute('data-viewer-caption') || '',
  }));
}

export function ImageViewerProvider({ children }) {
  const [state, setState] = useState(null); // { items, index }
  const opener = useRef(null);

  const open = useCallback((src) => {
    const items = collect();
    const index = Math.max(0, items.findIndex((i) => i.src === src));
    opener.current = document.activeElement;
    setState({ items: items.length ? items : [{ src, caption: '' }], index });
  }, []);

  const close = useCallback(() => {
    setState(null);
    const el = opener.current;
    if (el && typeof el.focus === 'function') requestAnimationFrame(() => el.focus({ preventScroll: true }));
  }, []);

  return (
    <ViewerContext.Provider value={open}>
      {children}
      {createPortal(
        <AnimatePresence>{state && <Viewer key="viewer" state={state} setState={setState} close={close} />}</AnimatePresence>,
        document.body,
      )}
    </ViewerContext.Provider>
  );
}

function Viewer({ state, setState, close }) {
  const reduce = useReducedMotion();
  const { items, index } = state;
  const item = items[index];
  const many = items.length > 1;
  const closeBtn = useRef(null);
  const dialog = useRef(null);
  const touch = useRef(null);

  const step = useCallback(
    (d) => setState((s) => (s ? { ...s, index: (s.index + d + s.items.length) % s.items.length } : s)),
    [setState],
  );

  useEffect(() => {
    closeBtn.current?.focus({ preventScroll: true });
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (many && e.key === 'ArrowRight') step(1);
      else if (many && e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Tab') {
        // keep focus inside the viewer
        const f = dialog.current?.querySelectorAll('button');
        if (!f?.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close, step, many]);

  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e) => {
    if (!touch.current || !many) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  };

  const pop = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, scale: 0.85 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.92 },
      };
  const spring = reduce ? { duration: 0.15 } : { type: 'spring', stiffness: 380, damping: 26 };

  return (
    <motion.div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={item.caption ? `Image viewer: ${item.caption}` : 'Image viewer'}
      className="fixed inset-0 z-[10002] flex flex-col items-center justify-center bg-black/85 p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0.12 : 0.2 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button
        ref={closeBtn}
        type="button"
        onClick={close}
        aria-label="Close image viewer"
        className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-2xl leading-none text-white hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        ×
      </button>

      <AnimatePresence mode="wait" initial={true}>
        <motion.figure
          key={item.src}
          className="flex max-h-full max-w-full flex-col items-center"
          {...pop}
          transition={spring}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <img
            src={item.src}
            alt={item.caption}
            className="max-h-[80vh] max-w-[92vw] rounded object-contain shadow-2xl"
            draggable="false"
          />
          {(item.caption || many) && (
            <figcaption className="mt-3 max-w-2xl text-center text-sm text-white/85">
              {item.caption}
              {many && <span className="ml-2 text-white/60">({index + 1} of {items.length})</span>}
            </figcaption>
          )}
        </motion.figure>
      </AnimatePresence>

      {many && (
        <>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-4"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next image"
            className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-4"
          >
            ›
          </button>
        </>
      )}
    </motion.div>
  );
}

// A button that shows an image and opens it in the viewer.
export function ViewableImage({ src, caption, children, className = '' }) {
  const open = useImageViewer();
  return (
    <button
      type="button"
      data-viewer-src={src}
      data-viewer-caption={caption}
      onClick={() => open(src)}
      aria-label={`${caption ? `${caption} ` : ''}Open larger view`}
      className={`block w-full cursor-zoom-in text-left ${className}`}
    >
      {children}
    </button>
  );
}
