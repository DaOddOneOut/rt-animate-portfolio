// src/effects/protect-media.js
// Makes casual saving of the portfolio artwork harder (owner request, Dec 3, 2026): no right-click
// menu and no dragging on images and videos. On phones the long-press "Save image" menu is blocked
// by the CSS in index.css (-webkit-touch-callout) and by the contextmenu handler on Android.
// Text, links and buttons keep working normally. This deters casual saving only: screenshots,
// screen recording and browser developer tools cannot be blocked by any website.
const isMedia = (el) => !!el && (el.tagName === 'IMG' || el.tagName === 'VIDEO' || el.tagName === 'PICTURE');

export default function protectMedia() {
  const block = (e) => {
    if (isMedia(e.target)) e.preventDefault();
  };
  document.addEventListener('contextmenu', block);
  document.addEventListener('dragstart', block);
  return () => {
    document.removeEventListener('contextmenu', block);
    document.removeEventListener('dragstart', block);
  };
}
