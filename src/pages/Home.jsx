// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { useStyleEngine } from '../theme/StyleContext';
import { realProjects } from '../data/projects';
import links from '../data/links';
import { BRAND } from '../data/site';
import HeroMascot from '../components/HeroMascot';
import Rise from '../components/Rise';
import useHoverPlay from '../components/useHoverPlay';
import { mascotImg } from '../data/assets';

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };
const item = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } } };

const frame = {
  border: 'var(--border-w) solid rgb(var(--line))',
  boxShadow: 'var(--card-shadow)',
  background: 'rgb(var(--card))',
};

// Home work card; finished projects with a <slug>.preview clip play it on hover (desktop only).
function WorkCard({ p }) {
  const { ref, active, enabled, handlers } = useHoverPlay();
  return (
    <Link to={`/projects/${p.slug}`} className="card card-hover block overflow-hidden" aria-label={`${p.title} (case study)`} {...handlers}>
      <div className="art-frame px-art relative aspect-[16/10] overflow-hidden border-b-[length:var(--border-w)] border-line">
        <img src={p.thumb || p.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
        {p.preview && enabled && (
          <video controlsList="nodownload"
            ref={ref}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${active ? 'opacity-100' : 'opacity-0'}`}
            src={p.preview}
            muted
            playsInline
            loop
            preload="none"
            aria-hidden="true"
          />
        )}
      </div>
      <div className="p-3">
        <h3 className="t-h3">{p.title}</h3>
        {p.credit && <p className="mt-1 text-xs font-bold uppercase tracking-wide text-muted">{p.credit} · {p.year}</p>}
      </div>
    </Link>
  );
}

// Only finished work is featured on the home page. Concepts stay on the Portfolio page with their labels.
function LatestWork() {
  const picks = realProjects.slice(0, 3);
  if (picks.length === 0) {
    return (
      <section aria-labelledby="latest-title" className="mx-auto max-w-6xl px-4 pb-6 pt-8">
        <div className="card flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <h2 id="latest-title" className="t-h2 mb-1">New work in progress</h2>
            <p className="text-muted">Finished projects are being prepared for the portfolio. See what is in development now.</p>
          </div>
          <Link to="/projects" className="btn btn-ghost">View portfolio</Link>
        </div>
      </section>
    );
  }
  return (
    <section aria-labelledby="latest-title" className="mx-auto max-w-6xl px-4 pb-6 pt-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h2 id="latest-title" className="t-h1">Latest work</h2>
        <Link to="/projects" className="btn btn-ghost">View full portfolio</Link>
      </div>
      <ul className="grid gap-6 sm:grid-cols-3">
        {picks.map((p, i) => (
          <li key={p.slug} className="tilt">
            <Rise index={i}>
              <WorkCard p={p} />
            </Rise>
          </li>
        ))}
      </ul>
    </section>
  );
}

// One section for the style engine: the hoodie mascot redrawn in ten animation styles (owner-supplied
// Dec 1, 2026; replaces the earlier vest-character set), one per animation style. Clicking one re-skins the whole site; the
// choice is saved (localStorage, via the style engine) and carries to every page. Replaces the older
// "Ten ways to draw one story" reel, which offered the same choice twice.
function StyleSection() {
  const { styles, order, active, mode, busy, setMode } = useStyleEngine();
  const s = styles[active];
  return (
    <section id="styles" aria-labelledby="styles-title" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14">
      <h2 id="styles-title" className="t-h1">
        One character, <span className="scribble text-accent-ink">ten styles</span>
      </h2>
      <p className="mt-5 max-w-3xl text-lg text-muted">
        Tap a version of the character and the whole site redraws itself in that style. Your pick stays on every page. Left alone, each page opens in its own style.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className={`btn ${mode === 'auto' ? '' : 'btn-ghost'}`} disabled={busy} aria-pressed={mode === 'auto'} onClick={() => setMode('auto')}>
          Auto: a style per page
        </button>
        <button type="button" className={`btn ${mode === 'shuffle' ? '' : 'btn-ghost'}`} disabled={busy} aria-pressed={mode === 'shuffle'} onClick={() => setMode('shuffle')}>
          Shuffle every page
        </button>
        <Link to="/style-lab" className="self-center text-accent-ink underline underline-offset-4">
          Explore every style in the Style Lab
        </Link>
      </div>

      <ul className="mt-8 grid grid-cols-4 gap-1.5 sm:grid-cols-5 sm:gap-3 lg:grid-cols-10">
        {order.map((id) => {
          const on = active === id && mode === id;
          return (
            <li key={id} className="min-w-0">
              <button
                type="button"
                onClick={() => setMode(id)}
                disabled={busy}
                aria-pressed={on}
                title={styles[id].name}
                className={`group flex w-full flex-col items-center gap-1 overflow-hidden rounded-[var(--tile-radius)] px-0.5 pb-1.5 pt-1 sm:px-1 transition ${on ? 'bg-accent/15 ring-2 ring-accent' : 'hover:bg-accent/10'}`}
              >
                <img src={mascotImg(id, 'thumb')} alt="" width="160" height="160" loading="lazy" className="aspect-square w-full transition-transform group-hover:scale-105" />
                <span className="w-full text-center font-sans text-[10.5px] normal-case leading-tight tracking-normal sm:text-[11px]" style={{ fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif" }}>{styles[id].name}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="card mt-8 grid items-center gap-5 p-5 sm:grid-cols-[9rem_1fr]" aria-live="polite">
        <img src={mascotImg(active)} alt={`The RT.Animation mascot drawn in the ${styles[s.mascot || active].name} style`} width="800" height="800" className="mx-auto aspect-square w-36" />
        <div>
          <p className="text-sm text-muted">{mode === 'auto' ? 'This page is drawn in' : mode === 'shuffle' ? 'Shuffled to' : 'Showing'}</p>
          <h3 className="t-h2">{s.name}</h3>
          <span className="chip mt-2">{s.tag}</span>
          <p className="mt-3 text-muted">{s.blurb}</p>
          <p className="mt-1 text-sm italic text-muted">Think: {s.refs}</p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {

  return (
    <>
      <Helmet>
        <title>{`${BRAND} | Home`}</title>
        <meta
          name="description"
          content="Rich is a motion designer and animator blending traditional 2D animation with modern design. Explore his work and projects in development."
        />
      </Helmet>

      <section className="home-section mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 md:grid-cols-[1.1fr_0.9fr] md:py-20">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.p variants={item} className="chip chip-on mb-5 !px-4 !py-1">
            2D &amp; 3D Motion Designer · NYC
          </motion.p>

          <motion.h1 variants={item} className="t-hero">
            Hey, I’m <span className="scribble text-accent-ink">Rich</span>
          </motion.h1>

          <motion.p variants={item} className="mt-7 max-w-xl text-xl">
            I design and animate for brands, products and church media teams, in 2D and 3D.
          </motion.p>
          <motion.p variants={item} className="mt-3 max-w-xl text-muted">
            This whole site is a demo reel: every page is drawn in a different 2D animation style, and the transitions between them change too.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/projects" className="btn">View My Work</Link>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => document.getElementById('styles')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Try the 10 styles
            </button>
          </motion.div>

          {links.resume && (
            <motion.p variants={item} className="mt-5 text-sm text-muted">
              Looking for my resume?{' '}
              <a href={links.resume} download className="text-accent-ink underline underline-offset-4">Grab it here</a>
            </motion.p>
          )}
        </motion.div>

        <motion.div
          className="relative mx-auto w-[min(78vw,26rem)]"
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 110, damping: 14, delay: 0.2 }}
        >
          <HeroMascot frame={frame} />

          <a href="#styles" className="chip chip-on absolute -right-2 top-5 rotate-3 !px-3">See him in ten styles</a>
        </motion.div>
      </section>

      <section aria-labelledby="reel-title" className="mx-auto max-w-6xl px-4 pb-4">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <h2 id="reel-title" className="t-h1">Showreel</h2>
          <p className="text-sm text-muted">39 seconds · no sound · 2020 to 2026</p>
        </div>
        <div className="card overflow-hidden">
          <video controlsList="nodownload"
            className="block aspect-video w-full bg-black"
            src="/reel/rt-animation-reel.mp4"
            poster="/reel/rt-animation-reel.webp"
            controls
            muted
            playsInline
            preload="none"
            aria-label="RT.Animation showreel (silent video)"
          />
        </div>
      </section>

      <StyleSection />
      <LatestWork />
    </>
  );
}
