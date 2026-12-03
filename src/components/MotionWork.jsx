import { motionWork, specWork } from '../data/motion';
import useHoverPlay from './useHoverPlay';
import { ViewableImage } from './ImageViewer';
import Rise from './Rise';

// 3D & Motion: silent clips that load only when played (preload="none"), each with a poster still.
// On desktop they also play while hovered (useHoverPlay); touch and reduced-motion visitors use the controls.
function MotionCard({ item, index }) {
  const { ref, handlers } = useHoverPlay({ rewind: false });
  return (
    <li>
      <Rise index={index}>
      <div className="card card-hover flex h-full flex-col overflow-hidden">
      <div className="relative aspect-video bg-black" {...handlers}>
        <video controlsList="nodownload"
          ref={ref}
          className="h-full w-full object-contain"
          src={`/motion/${item.slug}.mp4`}
          poster={`/motion/${item.slug}.webp`}
          controls
          muted
          loop
          playsInline
          preload="none"
          aria-label={`${item.title} (silent video)`}
        />
        {item.status && (
          <span className="chip chip-on absolute left-2 top-2 !text-[0.7rem]">{item.status}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="t-h3">{item.title}</h3>
        <p className="text-sm text-muted">{item.blurb}</p>
        <p className="text-xs text-muted">
          {item.kind} · {item.year}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          {item.tools.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
        {item.extra && (
          <ViewableImage src={item.extra.src} caption={item.extra.label} className="mt-1 !flex items-center gap-3 text-sm text-accent-ink underline underline-offset-4">
            <img src={item.extra.src} alt="" width="96" height="56" loading="lazy" className="h-14 w-24 rounded object-cover" />
            {item.extra.label}
          </ViewableImage>
        )}
      </div>
      </div>
      </Rise>
    </li>
  );
}

function Grid({ items }) {
  return (
    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it, i) => (
        <MotionCard key={it.slug} item={it} index={i} />
      ))}
    </ul>
  );
}

export default function MotionWork() {
  return (
    <>
      <section aria-labelledby="motion-work" className="mb-16">
        <h2 id="motion-work" className="t-h2 mb-2">3D &amp; Motion</h2>
        <p className="mb-6 max-w-2xl text-muted">
          Selected 3D and motion coursework, 2020. Clips play without sound.
        </p>
        <Grid items={motionWork} />
      </section>

      <section aria-labelledby="spec-work" className="mb-16">
        <h2 id="spec-work" className="t-h2 mb-2">Spec Ads</h2>
        <p className="mb-6 max-w-2xl text-muted">
          Unofficial practice ads made with real brands&apos; products. Not commissioned by, affiliated with or endorsed by the brands shown.
        </p>
        <Grid items={specWork} />
      </section>
    </>
  );
}
