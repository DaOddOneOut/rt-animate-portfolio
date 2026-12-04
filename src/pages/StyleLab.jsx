// src/pages/StyleLab.jsx
// Style Lab (Dec 4, 2026, phase 1 of the theme-system review): one page showing every look the site
// can take, read straight from the style engine's registry (src/theme/styles.js), so a new style
// appears here automatically. Each card has the character, name, description, a live sample in
// that style's own colors and fonts, a "Try it" button and a share link (?style=<id>).
// Fonts for the samples load only as each card comes on screen.
import { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useStyleEngine } from '../theme/StyleContext';
import { STYLE_ORDER, PICKER_ORDER, ensureFonts } from '../theme/styles';
import StylePreview from '../theme/StylePreview';
import Rise from '../components/Rise';
import { mascotImg } from '../data/assets';

const THEMES = PICKER_ORDER.filter((id) => !STYLE_ORDER.includes(id));
const firstFont = (stack) => stack.split(',')[0].replace(/['"]/g, '').trim();

export const shareUrl = (id) =>
  `${typeof window !== 'undefined' ? window.location.origin : 'https://rtanimate.com'}/?style=${id}`;

function StyleCard({ id, index }) {
  const { styles, mode, active, dark, busy, setMode } = useStyleEngine();
  const s = styles[id];
  const ref = useRef(null);
  const [copied, setCopied] = useState(null); // null | 'ok' | 'manual'
  const locked = mode === id;
  const showing = active === id;

  // load this style's fonts only when its card is near the screen
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      ensureFonts(id);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          ensureFonts(id);
          io.disconnect();
        }
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [id]);

  const copy = async () => {
    const url = shareUrl(id);
    try {
      await navigator.clipboard.writeText(url);
      setCopied('ok');
    } catch {
      setCopied('manual');
    }
  };

  const drawing = s.mascot ? styles[s.mascot].name : s.name;

  return (
    <li ref={ref}>
      <Rise index={index}>
        <article className="card card-hover flex h-full flex-col p-5" aria-labelledby={`lab-${id}`}>
          <div className="flex items-start gap-4">
            <img
              src={mascotImg(id, 'thumb')}
              alt={`The RT.Animation mascot, ${drawing} drawing`}
              width="160"
              height="160"
              loading="lazy"
              className="aspect-square w-20 shrink-0 sm:w-24"
            />
            <div className="min-w-0">
              <h3 id={`lab-${id}`} className="t-h3 leading-tight">{s.name}</h3>
              <span className="chip mt-2">{s.tag}</span>
              {showing && <p className="mt-2 text-sm font-bold text-accent-ink">Showing now</p>}
            </div>
          </div>

          <p className="mt-4 text-muted">{s.blurb}</p>
          <p className="mt-1 text-sm italic text-muted">Think: {s.refs}</p>
          {s.mascot && <p className="mt-1 text-sm text-muted">Shows the {styles[s.mascot].name} drawing of the character.</p>}

          <div className="mt-4">
            <StylePreview id={id} dark={dark} />
          </div>
          <p className="mt-2 text-sm text-muted">
            Type: {firstFont(s.fonts.display)}
            {firstFont(s.fonts.body) !== firstFont(s.fonts.display) && ` with ${firstFont(s.fonts.body)}`}
          </p>

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
            <button
              type="button"
              className={`btn ${locked ? '' : 'btn-ghost'}`}
              disabled={busy}
              aria-pressed={locked}
              onClick={() => setMode(id)}
            >
              {locked ? 'Selected' : 'Try it'}
            </button>
            <button type="button" className="btn btn-ghost" onClick={copy} aria-describedby={`share-${id}`}>
              Copy link
            </button>
          </div>
          <p id={`share-${id}`} className="mt-2 min-h-[1.25rem] text-sm text-muted" aria-live="polite">
            {copied === 'ok' && 'Link copied. Anyone who opens it sees the site in this style.'}
            {copied === 'manual' && (
              <>
                Copy this link:{' '}
                <input
                  readOnly
                  value={shareUrl(id)}
                  onFocus={(e) => e.target.select()}
                  className="input mt-1 w-full text-sm"
                  aria-label={`Share link for ${s.name}`}
                />
              </>
            )}
          </p>
        </article>
      </Rise>
    </li>
  );
}

export default function StyleLab() {
  const { styles, mode, active, busy, setMode } = useStyleEngine();
  return (
    <>
      <Helmet>
        <title>Style Lab | RT.Animation</title>
        <meta
          name="description"
          content="Every look the RT.Animation site can take: one character drawn in ten animation styles, plus the Glass UI theme. Try one or share a link."
        />
      </Helmet>

      <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="lab-title">
        <h1 id="lab-title" className="t-h1">
          Style <span className="scribble text-accent-ink">Lab</span>
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-muted">
          Every look this site can take: one character drawn in ten animation styles, plus an interface theme. Try one and the
          whole site redraws itself. Copy a link to send someone straight to a style.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" className={`btn ${mode === 'auto' ? '' : 'btn-ghost'}`} disabled={busy} aria-pressed={mode === 'auto'} onClick={() => setMode('auto')}>
            Auto: a style per page
          </button>
          <button type="button" className={`btn ${mode === 'shuffle' ? '' : 'btn-ghost'}`} disabled={busy} aria-pressed={mode === 'shuffle'} onClick={() => setMode('shuffle')}>
            Shuffle every page
          </button>
          <p className="text-sm text-muted" aria-live="polite">
            Now showing: <span className="font-bold text-ink">{styles[active].name}</span>
          </p>
        </div>

        <h2 className="t-h2 mt-12">Drawn styles</h2>
        <p className="mt-2 max-w-3xl text-muted">The same character, drawn ten ways. Each one brings its own colors, type, cursor and page transition.</p>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STYLE_ORDER.map((id, i) => (
            <StyleCard key={id} id={id} index={i} />
          ))}
        </ul>

        {THEMES.length > 0 && (
          <>
            <h2 className="t-h2 mt-14">Interface themes</h2>
            <p className="mt-2 max-w-3xl text-muted">Looks borrowed from app design rather than animation. They reuse one of the drawings above.</p>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {THEMES.map((id, i) => (
                <StyleCard key={id} id={id} index={i} />
              ))}
            </ul>
          </>
        )}
      </section>
    </>
  );
}
