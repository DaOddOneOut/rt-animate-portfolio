// 3D & MOTION WORK. Owner-supplied clips (Nov 30, 2026). Owner confirmed: personal work from 2020,
// except the two Thrillimation pieces (school project); no AI used; music muted (files have no audio);
// Sushi Boy: owner designed and animated it, the game build is still in progress; Tic Tac shown as a
// labeled spec ad; Marvel/Avengers pieces left out at the owner's request. Tools are Claude's reading of
// each clip, which the owner asked Claude to settle ("fix"); correct them here if any are wrong.
// Dec 3, 2026: owner confirmed these were class projects, labeled "Coursework" (Sushi Boy stays
// Personal, Tic Tac stays a spec ad); owner corrected the tools on Solar System, both Thrillimation
// pieces and Feeling Good.
// Media lives in public/motion/<slug>.mp4 (H.264, muted) with a <slug>.webp poster.

const C4D = 'Cinema 4D';
const AE = 'After Effects';
const PR = 'Premiere Pro';

// `show: false` keeps a clip here but off the page (trimmed to the strongest pieces Dec 22, 2026).
const allMotion = [
  {
    slug: 'character-walk',
    title: '3D Character: Outfit & Walk Cycle',
    blurb: 'Textured character in a turnaround and walk cycle, with clothing built from sewing patterns.',
    kind: 'Coursework',
    year: 2020,
    tools: ['Marvelous Designer', C4D],
    extra: { src: '/motion/garment-patterns.webp', label: 'Garment patterns in Marvelous Designer' },
  },
  {
    slug: 'spider-giraffe',
    show: false,
    title: 'Creature Model: Spider-Giraffe',
    blurb: 'Original creature, modeled, UV-mapped and texture-painted, on a turntable.',
    kind: 'Coursework',
    year: 2020,
    tools: [C4D],
  },
  {
    slug: 'infinity-love',
    title: 'Love U for Infinity',
    blurb: 'Kinetic type wrapped around a looping infinity ribbon.',
    kind: 'Coursework',
    year: 2020,
    tools: [C4D],
  },
  {
    slug: 'diamond-shatter',
    title: 'Diamond Shatter',
    blurb: 'A cut diamond breaks apart and pulls itself back together.',
    kind: 'Coursework',
    year: 2020,
    tools: [C4D],
  },
  {
    slug: 'get-more-eyeballs',
    title: 'Get More Eyeballs',
    blurb: 'Simulated eyeballs pour in and stack into a number before the tagline lands.',
    kind: 'Coursework',
    year: 2020,
    tools: [C4D],
  },
  {
    slug: 'flip-grid',
    show: false,
    title: 'Flip Grid Countdown',
    blurb: 'A wall of tiles flips to count down from 3.',
    kind: 'Coursework',
    year: 2020,
    tools: [C4D],
  },
  {
    slug: 'solar-system',
    show: false,
    title: 'Solar System',
    blurb: 'The sun and planets drifting through a star field.',
    kind: 'Coursework',
    year: 2020,
    tools: [C4D, AE],
  },
  {
    slug: 'thrillimation-intro',
    show: false,
    title: 'Thrillimation: Logo Intro',
    blurb: '3D title reveal for the Thrillimation showcase.',
    kind: 'Coursework',
    year: 2020,
    tools: [C4D, AE, PR],
  },
  {
    slug: 'thrillimation-bumper',
    show: false,
    title: 'Thrillimation: Bumper',
    blurb: 'Vortex transition bumper that frames clips from the showcase.',
    kind: 'Coursework',
    year: 2020,
    tools: [C4D, AE, PR],
  },
  {
    slug: 'feeling-good',
    title: 'Feeling Good: Dance Loop',
    blurb: '2D character dance loop under stage lights.',
    kind: 'Coursework',
    year: 2020,
    tools: ['Adobe Illustrator', AE, 'Adobe Animate'],
  },
  {
    slug: 'sushi-boy',
    title: 'Sushi Boy: Mobile Game',
    blurb: 'Stacking game: title screen, gameplay and menus. I designed and animated it; the game build is still in progress.',
    kind: 'Personal',
    status: 'Game in development',
    year: 2020,
    tools: ['Adobe Illustrator', AE],
  },
];

export const motionWork = allMotion.filter((m) => m.show !== false);

export const specWork = [
  {
    slug: 'tic-tac-spec',
    title: 'Tic Tac: Holiday Spec Ad',
    blurb: 'Mints pour in and fill the packs before the end card. Unofficial practice ad.',
    kind: 'Spec ad',
    year: 2020,
    tools: [C4D, AE],
  },
];
