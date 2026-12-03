// src/effects/shimmer.js
// Shimmer placeholders (Dec 3, 2026): lazy-loaded images show a soft moving shimmer (CSS in
// index.css, img.is-loading) until they finish loading, instead of an empty space. Watches the
// page for images added later (route changes, lightbox, viewer).
function track(img) {
  if (img.dataset.shimmer) return;
  img.dataset.shimmer = '1';
  if (img.complete && img.naturalWidth > 0) return;
  img.classList.add('is-loading');
  const done = () => img.classList.remove('is-loading');
  img.addEventListener('load', done, { once: true });
  img.addEventListener('error', done, { once: true });
}

export default function shimmer() {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return undefined;
  const scan = (root) => {
    if (root.tagName === 'IMG' && root.loading === 'lazy') track(root);
    root.querySelectorAll?.('img[loading="lazy"]').forEach(track);
  };
  scan(document.body);
  const mo = new MutationObserver((list) => {
    list.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && scan(n)));
  });
  mo.observe(document.body, { childList: true, subtree: true });
  return () => mo.disconnect();
}
