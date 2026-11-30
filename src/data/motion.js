// 3D & MOTION WORK. Owner-supplied clips (Nov 30, 2026). Owner confirmed: personal work from 2020,
// except the two Thrillimation pieces (school project); no AI used; music muted (files have no audio);
// Sushi Boy: owner designed and animated it, the game build is still in progress; Tic Tac shown as a
// labeled spec ad; Marvel/Avengers pieces left out at the owner's request. Tools are Claude's reading of
// each clip, which the owner asked Claude to settle ("fix"); correct them here if any are wrong.
// Media lives in public/motion/<slug>.mp4 (H.264, muted) with a <slug>.webp poster.

const C4D = 'Cinema 4D';
const AE = 'After Effects';

export const motionWork = [
  {
    slug: 'character-walk',
    title: '3D Character: Outfit & Walk Cycle',
    blurb: 'Textured character in a turnaround and walk cycle, with clothing built from sewing patterns.',
    kind: 'Personal',
    year: 2020,
    tools: ['Marvelous Designer', C4D],
    extra: { src: '/motion/garment-patterns.webp', label: 'Garment patterns in Marvelous Designer' },
  },
  {
    slug: 'spider-giraffe',
    title: 'Creature Model: Spider-Giraffe',
    blurb: 'Original creature, modeled, UV-mapped and texture-painted, on a turntable.',
    kind: 'Personal',
    year: 2020,
    tools: [C4D],
  },
  {
    slug: 'infinity-love',
    title: 'Love U for Infinity',
    blurb: 'Kinetic type wrapped around a looping infinity ribbon.',
    kind: 'Personal',
    year: 2020,
    tools: [C4D],
  },
  {
    slug: 'diamond-shatter',
    title: 'Diamond Shatter',
    blurb: 'A cut diamond breaks apart and pulls itself back together.',
    kind: 'Personal',
    year: 2020,
    tools: [C4D],
  },
  {
    slug: 'get-more-eyeballs',
    title: 'Get More Eyeballs',
    blurb: 'Simulated eyeballs pour in and stack into a number before the tagline lands.',
    kind: 'Personal',
    year: 2020,
    tools: [C4D],
  },
  {
    slug: 'flip-grid',
    title: 'Flip Grid Countdown',
    blurb: 'A wall of tiles flips to count down from 3.',
    kind: 'Personal',
    year: 2020,
    tools: [C4D],
  },
  {
    slug: 'solar-system',
    title: 'Solar System',
    blurb: 'The sun and planets drifting through a star field.',
    kind: 'Personal',
    year: 2020,
    tools: [C4D],
  },
  {
    slug: 'thrillimation-intro',
    title: 'Thrillimation: Logo Intro',
    blurb: '3D title reveal for the Thrillimation showcase.',
    kind: 'School project',
    year: 2020,
    tools: [C4D, AE],
  },
  {
    slug: 'thrillimation-bumper',
    title: 'Thrillimation: Bumper',
    blurb: 'Vortex transition bumper that frames clips from the showcase.',
    kind: 'School project',
    year: 2020,
    tools: [AE],
  },
  {
    slug: 'feeling-good',
    title: 'Feeling Good: Dance Loop',
    blurb: '2D character dance loop under stage lights.',
    kind: 'Personal',
    year: 2020,
    tools: [AE],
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
