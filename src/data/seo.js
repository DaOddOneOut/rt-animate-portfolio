// src/data/seo.js
// Canonical address for the page on screen. It always points to rtanimate.com, so search engines
// treat that as the real site even when the same build is served from another address (such as
// the Vercel deployments). Page titles and descriptions stay with each page's <Helmet>. Pages that
// don't exist get noindex so they stay out of search results. Added Dec 2, 2026.
import { findProject } from './projects';

export const SITE_URL = 'https://rtanimate.com';
const PAGES = ['/', '/projects', '/about', '/contact', '/style-lab'];

// Returns { canonical, noindex } for a path.
export function metaFor(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (PAGES.includes(path)) return { canonical: `${SITE_URL}${path}`, noindex: false };

  const m = path.match(/^\/projects\/([^/]+)$/);
  const project = m && findProject(m[1]);
  if (project && project.published !== false && project.caseStudy) {
    return { canonical: `${SITE_URL}${path}`, noindex: false };
  }
  return { canonical: null, noindex: true };
}

function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (value == null) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

// Writes the canonical link (and noindex for missing pages) into <head>.
export function applyMeta(pathname) {
  const { canonical, noindex } = metaFor(pathname);
  setTag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', canonical);
  setTag('meta[name="robots"]', () => Object.assign(document.createElement('meta'), { name: 'robots' }), 'content', noindex ? 'noindex' : null);
  setTag('meta[property="og:url"]', () => document.createElement('meta'), 'content', canonical || `${SITE_URL}/`);
}
