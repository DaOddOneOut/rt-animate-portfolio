#!/usr/bin/env node
// scripts/media-sizes.js (Dec 8, 2026)
// Records the width and height of every image in src/assets/projects into
// src/data/media-sizes.json, so pages can reserve the right space before an image loads (no
// jumping while images arrive). Runs automatically before `npm run build` and `npm start`.
// No dependencies: reads the size straight from each file's header (WebP, PNG, JPEG).
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '..', 'src', 'assets', 'projects');
const OUT = path.join(__dirname, '..', 'src', 'data', 'media-sizes.json');

function webp(b) {
  const chunk = b.toString('ascii', 12, 16);
  if (chunk === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (chunk === 'VP8L') {
    const bits = b.readUInt32LE(21);
    return [1 + (bits & 0x3fff), 1 + ((bits >> 14) & 0x3fff)];
  }
  if (chunk === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  return null;
}
function png(b) {
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
}
function jpeg(b) {
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) return null;
    const m = b[i + 1];
    const len = b.readUInt16BE(i + 2);
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + len;
  }
  return null;
}

const sizes = {};
if (fs.existsSync(DIR)) {
  fs.readdirSync(DIR)
    .filter((f) => /\.(webp|png|jpe?g)$/i.test(f))
    .sort()
    .forEach((f) => {
      try {
        const b = fs.readFileSync(path.join(DIR, f));
        const ext = path.extname(f).toLowerCase();
        const s = ext === '.webp' ? webp(b) : ext === '.png' ? png(b) : jpeg(b);
        if (s && s[0] > 0 && s[1] > 0) sizes[f] = s;
      } catch {
        /* unreadable file: leave it out, the page simply won't reserve space for it */
      }
    });
}
fs.writeFileSync(OUT, `${JSON.stringify(sizes, null, 1)}\n`);
console.log(`media-sizes: ${Object.keys(sizes).length} images`);
