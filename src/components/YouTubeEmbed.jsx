// src/components/YouTubeEmbed.jsx
// Click-to-play YouTube video for case studies. Nothing is requested from YouTube until the visitor
// presses play, so the page stays fast. The box keeps its shape, so nothing jumps when it loads.
import { useState } from 'react';

export default function YouTubeEmbed({ id, title, vertical = false, poster }) {
  const [playing, setPlaying] = useState(false);
  const shape = vertical ? 'mx-auto aspect-[9/16] max-h-[80vh]' : 'aspect-video w-full';

  return (
    <div className="bg-black">
      <div className={`relative overflow-hidden ${shape}`}>
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            className="absolute inset-0 h-full w-full border-0"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${title}`}
            className="absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-4 p-6 text-center text-white"
          >
            {poster && <img src={poster} alt="" draggable="false" className="absolute inset-0 h-full w-full object-cover opacity-60" />}
            <span aria-hidden="true" className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white pl-1 text-2xl text-black">▶</span>
            <span className="relative text-lg font-bold">{title}</span>
          </button>
        )}
      </div>
    </div>
  );
}
