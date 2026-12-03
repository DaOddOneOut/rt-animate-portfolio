// src/components/ProjectMediaCard.jsx
// The clickable artwork thumbnail: tiny blurred placeholder first, then the card-sized image,
// and an optional hover preview clip if <slug>.preview.webm|mp4 exists.
import { useState } from 'react';
import useHoverPlay from './useHoverPlay';
import { STATUS } from '../data/projects';

export default function ProjectMediaCard({ project, className = '', onClick }) {
  const { title, image, thumb, blur, preview, status, imageAlt } = project;
  const src = thumb || image;
  // Anything that is not finished work keeps its label on the image itself, so a cropped
  // screenshot or a shared thumbnail still says what it is.
  const badge = status && status !== 'real' ? STATUS[status]?.label : null;
  const altText = badge ? `${title} (${badge.toLowerCase()})` : imageAlt || title;

  const [loaded, setLoaded] = useState(false);
  const { ref: videoRef, active: hovered, enabled: canPreview, handlers } = useHoverPlay();

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open ${altText}`}
      className={`art-frame px-art group relative block w-full overflow-hidden text-left ${className}`}
      {...handlers}
    >
      {blur && (
        <img
          src={blur}
          alt=""
          aria-hidden="true"
          draggable="false"
          className={`absolute inset-0 h-full w-full scale-105 object-cover blur-2xl transition-opacity duration-500 ${loaded ? 'opacity-0' : 'opacity-100'}`}
        />
      )}

      {src ? (
        <img
          src={src}
          alt={altText}
          loading="lazy"
          decoding="async"
          draggable="false"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-[1.04] ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-sm text-muted">No image yet</div>
      )}

      {preview && canPreview && (
        <video controlsList="nodownload"
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}
          muted
          playsInline
          loop
          preload="none"
        >
          <source src={preview} type={preview.endsWith('.webm') ? 'video/webm' : 'video/mp4'} />
        </video>
      )}

      {badge && (
        <span className="chip chip-on pointer-events-none absolute left-3 top-3 !text-xs font-bold uppercase tracking-wide">
          {badge}
        </span>
      )}

      <span className="chip chip-on pointer-events-none absolute bottom-3 right-3 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
        View
      </span>
    </button>
  );
}
