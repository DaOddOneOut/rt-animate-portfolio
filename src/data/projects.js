// src/data/projects.js (CRA / Webpack)
//
// Portfolio content lives here. Every entry must be honest about what it is.
// See README.md > "Adding portfolio items" for the full checklist.
//
// status       'real'            finished work the owner made or contributed to, with rights to show it
//              'concept'         an idea or pitch, shown only as a concept preview
//              'in-development'  real work that is not finished yet
// published    false keeps an entry out of the public site until the owner approves it.
// role         what Rich actually did on this project, in plain words (required for 'real').
// tools        software actually used. List only tools that were used on this project.
// visual       where the card image comes from. Pick one key from VISUAL_SOURCES below.
// style        optional; one of the 10 site styles (src/theme/styles.js) the piece leans on.
//
// Assets go in src/assets/projects/ and are found by slug:
//   <slug>.webp        full size, used in the lightbox
//   <slug>.card.webp   grid thumbnail (optional; falls back to <slug>.webp)
//   <slug>.blur.webp   tiny blurred placeholder (optional)
//   <slug>.preview.webm | .mp4   optional hover / lightbox clip

import MEDIA_SIZES from './media-sizes.json';

export const STATUS = {
  real: { label: 'Completed project' },
  'in-development': { label: 'In development' },
  concept: { label: 'Concept preview' },
};

// Shown on every card and in the lightbox so visitors always know what they are looking at.
export const VISUAL_SOURCES = {
  final: null, // the image is the real finished work; no extra note
  'work-in-progress': 'Work-in-progress frame. Not final artwork.',
  'ai-concept': 'Temporary concept visual. Not final artwork and not client work.',
  mockup: 'Mockup for presentation. Not a live client deliverable.',
};

// FEATURED PROJECTS (Website & Portfolio Handoff, Nov 25, 2026).
// Unpublished until the owner confirms role, tools, status and supplies source media.
const featured = [
  // Case study for the finished 8-piece film (drafted Dec 20, 2026; approved and illustrated Dec 22, 2026).
  // Facts: owner-confirmed piece list and YouTube link (Dec 15, 2026); tools and solo work (Dec 2026).
  // Images to add in src/assets/projects/ (a figure stays hidden until its file exists):
  //   592-in-motion.webp, .card.webp, .blur.webp   cover
  //   592-in-motion.still-1.webp, .still-2.webp, .still-3.webp
  //   592-in-motion.render-before.webp, .render-after.webp
  {
    slug: '592-in-motion',
    title: '592 in Motion',
    status: 'real',
    published: true, // owner approved the wording Dec 22, 2026
    summary: 'A beat-synced short that celebrates Guyana in eight animated pieces, made in a dithered 3D style.',
    credit: 'Concept, 3D & animation',
    year: 2026,
    role: 'Concept, 3D modeling, animation, compositing and edit, with assistance from Claude. Self-initiated RT.Animation original.', // Claude credit confirmed by the owner Dec 22, 2026
    tools: ['Blender', 'After Effects', 'Illustrator', 'Claude'],
    aiAssisted: false,
    visual: 'final',
    imageAlt: 'Still from 592 in Motion, an animated short about Guyana',
    caseStudy: {
      cover: { caption: 'Stabroek Market clock, Canje pheasant and pepperpot, from the finished 8-piece film.' },
      youtube: {
        id: '0dCvzArhazE',
        vertical: true,
        title: '592 in Motion, the 8-piece film',
        caption: 'The finished 8-piece film. Playing it loads the video from YouTube.',
      },
      blocks: [
        {
          id: 'overview',
          title: 'Project overview',
          text: [
            '592 is Guyana\u2019s country calling code, and this film is a love letter to the place behind it. Eight pieces of Guyanese life each get a moment on screen, cut to the beat.',
            'The goal was to show a culture that rarely appears in motion design, in a style that feels handmade and modern at the same time.',
          ],
        },
        {
          id: 'pieces',
          title: 'The eight pieces',
          list: [
            'Stabroek Market clock',
            'Umana Yana',
            'Victoria Regia lily',
            'Pepperpot',
            'Cricket',
            'Canje pheasant (hoatzin), the national bird',
            'Easter kite',
            'The Golden Arrowhead',
          ],
          figures: [
            { file: 'still-1', caption: 'Stabroek Market clock.' },
            { file: 'still-2', caption: 'Canje pheasant.' },
            { file: 'still-3', caption: 'Umana Yana, Victoria Regia lily and Easter kite.', wide: true },
          ],
        },
        {
          id: 'look',
          title: 'Finding the look',
          text: [
            'Each piece was modeled in Blender, then given a dithered, limited-color finish that turns clean 3D into something closer to print. After Effects handled the timing to the music.',
          ],
          figures: [
            { file: 'render-before', caption: 'Before: the Blender render.' },
            { file: 'render-after', caption: 'After: the dithered final.' },
          ],
        },
        {
          id: 'scope',
          title: 'Starting with eight',
          text: [
            'The idea began as 16 pieces. I finished an 8-piece version first so there was a complete film to release and learn from. The full 16-piece film is planned for February 2027.',
          ],
        },
        { id: 'role', title: 'My role and tools', role: true },
        {
          id: 'credit',
          title: 'Inspiration',
          text: ['The format was inspired by bytecent\u2019s \u201c16 pieces of Japan\u201d.'],
        },
      ],
      linksTitle: 'Watch the film',
      links: [{ label: 'Watch on YouTube', href: 'https://youtube.com/shorts/0dCvzArhazE' }],
    },
  },
  // Client website, shown with permission (owner confirmed Dec 22, 2026). The shop's owner stays anonymous:
  // never add a name or photo here. Facts are from the site's own README and code.
  {
    slug: 'bikini-bottoms-up',
    title: 'Bikini Bottoms Up Online Shop',
    status: 'real',
    published: true,
    summary: 'A mobile-friendly online shop for a swimwear and clothing brand in Guyana, with an inventory the owner runs from a Google Sheet.',
    credit: 'Website design & development',
    year: 2026,
    role: 'Design direction, website design and development, and ongoing updates, with assistance from Claude.',
    tools: ['HTML & CSS', 'JavaScript', 'Google Sheets', 'Claude'],
    aiAssisted: false,
    visual: 'final',
    imageAlt: 'Bikini Bottoms Up website on desktop and phone, with a Guyana seawall sunset banner',
    caseStudy: {
      cover: { caption: 'The home page on desktop and phone.' },
      blocks: [
        {
          id: 'overview',
          title: 'Project overview',
          text: [
            'Bikini Bottoms Up sells swimwear, clothing and accessories in Guyana. The shop needed to work well on phones, show prices in Guyanese dollars, and be simple for the owner to keep up to date.',
          ],
          figures: [{ file: 'shop', caption: 'The swimwear page, set underwater.', wide: true }],
        },
        {
          id: 'features',
          title: 'What it does',
          list: [
            'More than 300 products across swimwear, clothing and accessories, with search, filters and sorting.',
            'The owner updates prices, sizes and stock in a Google Sheet, and the site follows.',
            'One bag shared across the whole shop, with orders sent on WhatsApp.',
            'Wishlist, size help and a dark mode.',
          ],
          figures: [
            { file: 'phone-browse', caption: 'Browsing on a phone.' },
            { file: 'phone-product', caption: 'A product page. AI product visualizations are labeled for shoppers.' },
          ],
        },
        {
          id: 'banner',
          title: 'The banner',
          text: ['The banner sets the name over a Guyana seawall at sunset, with a line of swimwear between two palms and a kite overhead.'],
          figures: [{ file: 'banner', caption: 'Banner artwork, also used for link previews.', wide: true }],
        },
        { id: 'role', title: 'My role and tools', role: true },
      ],
      linksTitle: 'Visit the shop',
      links: [{ label: 'Open the shop', href: 'https://daoddoneout.github.io/bikini-bottoms-up/' }],
    },
  },
  // Case study built from the Brand Asset Register v1.1, the Branding & Social Media Handoff,
  // TEST 008 and owner-supplied files (Nov 26, 2026). Only verified facts; wording
  // approved by the owner on Nov 26, 2026.
  {
    slug: 'rt-animation-brand-identity',
    title: 'RT.Animation Brand Identity',
    status: 'real',
    published: true,
    summary: 'The visual identity for RT.Animation: the RT. mark, a recurring mascot, a navy, ivory and gold palette, and the banners and icons used across social channels and email.',
    credit: 'Brand concept & creative direction', // short role for the project card (Dec 1, 2026), from the approved role
    year: 2026,
    role: "Brand concept, creative direction, visual refinement, Adobe Illustrator assembly and rollout across RT.Animation's digital channels.", // owner-approved Nov 26, 2026; AI wording removed at the owner's request (Dec 2, 2026)
    tools: ['Adobe Illustrator', 'AI image tools'], // Illustrator verified from RT_Banner.ai; specific AI tools not documented
    aiAssisted: false, // AI labels hidden for now at the owner's request (Dec 2, 2026); tools stay listed
    visual: 'final',
    imageAlt: 'RT.Animation Facebook banner with the wordmark, tagline, mascot and RT. mark',
    caseStudy: {
      tagline: 'Bringing Ideas to Motion.',
      cover: {
        caption: 'Facebook banner (2172 × 724), assembled in Adobe Illustrator and in use on the RT.Animation Facebook page.',
      },
      blocks: [
        {
          id: 'overview',
          title: 'Brand overview',
          text: [
            'RT.Animation is my independent animation and design studio name, with the tagline “Bringing Ideas to Motion.” It covers three areas of work: animation, motion graphics and digital design.',
            'The identity runs across rtanimate.com, the business email social@rtanimate.com, the RT.Animation Facebook and TikTok pages, the YouTube channel @rtanimateofficial, and my digital products.',
          ],
        },
        {
          id: 'objective',
          title: 'Creative objective',
          // owner-approved Nov 26, 2026
          text: ['Create one recognizable, consistent identity that works at every size, from a small profile icon to a wide banner, and carries across the website, social channels, email and products.'],
        },
        {
          id: 'logo',
          title: 'The official RT. mark',
          text: ['The official logo is the geometric ivory RT. mark with a gold dot, shown on midnight navy. The dot also closes the RT.Animation wordmark.'],
          figures: [
            { file: 'logo-mark', caption: 'Official RT. mark, rendered from the cleaned outlined vector master: ivory letters with a cut-out R counter and the gold dot, on midnight navy.', wide: true },
            { file: 'email-logo', caption: 'Square email logo (240 × 240) used with social@rtanimate.com.', small: true },
          ],
        },
        {
          id: 'mascot',
          title: 'Mascot',
          text: [
            'The primary RT.Animation mascot is a character with short locks, glasses and a goatee, wearing a black hoodie, a blue shirt and gold-trimmed headphones that carry the RT. mark. He appears on the banners alongside the logo and on the home page.',
            'The same character is redrawn in ten animation styles for the style picker on the home page. An earlier version, in a cream vest and tie, is kept as an archived variation.',
          ],
          figures: [
            { file: 'mascot', caption: 'Primary RT.Animation mascot, shown on midnight navy.' },
            { file: 'archived-variation', caption: 'Archived character variation: the earlier vest version of the mascot, no longer in primary use.', badge: 'Archived', small: true },
          ],
        },
        {
          id: 'palette',
          title: 'Color palette and typography',
          swatches: [
            { hex: '#0C1729', name: 'Midnight navy' },
            { hex: '#142B40', name: 'Deep blue' },
            { hex: '#213A50', name: 'Slate blue' },
            { hex: '#F3EBDD', name: 'Ivory' },
            { hex: '#D5B16B', name: 'Muted gold' },
            { hex: '#F4C578', name: 'Light gold' },
          ],
          swatchNote: 'Working palette from the Brand Asset Register, matched to the approved artwork.',
          type: [
            { font: 'Arial Bold', use: 'RT.Animation wordmark on the Facebook banner', weight: 700, style: 'normal' },
            { font: 'Arial Bold Italic', use: 'Tagline “Bringing Ideas to Motion.”', weight: 700, style: 'italic' },
            { font: 'Arial', use: 'Services line and web address', weight: 400, style: 'normal' },
          ],
          typeNote: 'Fonts verified from the embedded fonts in the Illustrator banner masters (RT_Banner.ai and RT_Banner_Master_v2.ai).',
        },
        {
          id: 'social',
          title: 'Social media applications',
          figures: [
            { file: 'studio-banner', caption: 'RT.Animation creative studio banner (2172 × 724), exported from the Illustrator banner master; in use as the YouTube channel banner.', wide: true },
            { file: 'profile-icon', caption: 'Circular gold-rimmed profile icon, in use on RT.Animation social profiles.', small: true },
          ],
        },
        {
          id: 'role',
          title: 'My role and tools',
          role: true,
          text: ['Adobe Illustrator 27.4 (Windows) is verified as the design tool for the Facebook banner master file. I directed the artwork and assembled the final pieces.'],
        },
        {
          id: 'assets',
          title: 'Approved artwork and source files',
          list: [
            'RT. mark, ivory and gold (transparent PNG, 1962 × 802): approved, in use.',
            'Square email logo (240 × 240): in use with social@rtanimate.com.',
            'Circular gold-rimmed profile icon (1254 × 1254): in use on social profiles.',
            'Primary mascot (transparent PNG, 1122 × 1402): in use on the banners and the home page.',
            'Facebook banner (PNG export, 2172 × 724), with Illustrator masters RT_Banner.ai and RT_Banner_Master_v2.ai (Illustrator 27.4): in use.',
            'Outlined vector master of the RT. mark (RT-logo-outlined.svg): cleaned Dec 2, 2026, with ivory letters, a cut-out R counter and the gold period; in use for the site icon and the logo above.',
            'Creative studio banner (PNG export, 2172 × 724), from the Illustrator banner master: received Dec 2, 2026; in use as the YouTube channel banner (owner confirmed Dec 3, 2026).',
            'Primary mascot in ten animation styles (transparent PNGs, 1254 × 1254): in use in the home-page style picker.',
            'Earlier mascot version (vest and tie): archived character variation.',
          ],
        },
      ],
      linksTitle: 'Find RT.Animation',
      links: [
        { label: 'Visit RT.Animation on YouTube', href: 'https://www.youtube.com/@rtanimateofficial' },
      ],
    },
  },
  // Case study built from the Passive Income & Content Handoff (Nov 25, 2026).
  // Media: Etsy_Main_Photo_v2.png (approved Etsy main photo; an illustrative display mockup, labeled
  // as such), Overview_Backgrounds_and_Titles.png and Overview_Social_Stills.png (renders of the
  // actual pack files), the RT.Animation promo video (RTAnimation_Christmas_Vertical_v3.mp4, recorded
  // in ProPresenter) and two frames cut from it. No generated replacement art.
  {
    slug: 'christmas-church-media-pack',
    title: 'Christmas Church Media Pack',
    status: 'real',
    published: true,
    summary: 'A ready-to-use set of countdowns, motion backgrounds, title screens and lower thirds for Christmas church services. On sale on Etsy and Gumroad.',
    credit: 'Product concept & creative direction', // short role for the project card (Dec 1, 2026), from the approved role
    year: 2026,
    role: 'Product concept, creative direction, branding, production review, compatibility testing, promotional screen recording and digital storefront management.', // owner-approved
    tools: ['ChatGPT', 'Claude'], // production tools
    testedWith: ['ProPresenter 22', 'Canva'], // compatibility testing tools
    aiAssisted: false, // AI labels hidden for now at the owner's request (Dec 2, 2026); tools stay listed
    visual: 'final',
    imageAlt: 'Display mockup of the Christmas Church Media Pack countdown on a church screen and a phone',
    visualNote: 'Cover image is a display mockup; the screen designs are from the pack.',
    caseStudy: {
      cover: {
        caption: 'Display mockup: an illustrative scene showing the pack\u2019s 5-minute countdown on a church screen and a social still on a phone. The screen designs are from the pack; the room and devices are not.',
      },
      overview: [
        'A digital download for church media teams: 34 files in one navy-and-gold design, all at 1920 × 1080.',
        'It was published on Etsy on November 13, 2026 and is also sold on Gumroad.',
      ],
      contents: [
        '2 countdowns (5 minutes and 1 minute) that hold on 00:00',
        '4 seamless, text-free motion loops (24 seconds) with 4 matching stills',
        '8 title screens: Welcome, Merry Christmas, Christmas Eve Service, Announcements, Giving, Prayer, Message, Closing',
        '3 lower thirds (Speaker, Scripture, Announcement) as transparent PNGs and editable SVGs',
        '8 text-free social stills, square and vertical',
        'A START_HERE guide and a single-organization license',
      ],
      formats: 'H.264 MP4 at 24 fps (silent), PNG and SVG. Fonts: Cormorant Garamond and DM Sans (SIL Open Font License).',
      // Owner-approved wording (November 25, 2026).
      objective:
        'Provide church media teams and volunteers with a consistent collection of Christmas service graphics that are easy to integrate into presentation software.',
      role: 'Product concept, creative direction, branding, production review, compatibility testing, promotional screen recording and digital storefront management.',
      testing: [
        'Tested in ProPresenter 22 on Windows (November 2026).',
        'Tested in Canva (November 23, 2026): all test files uploaded, including the SVG; in Present mode the 1-minute countdown stopped and held on 00:00; the Star Light loop ran past its 24-second point with no visible jump; the PNG and SVG lower thirds displayed correctly.',
        'Other applications have not been tested.',
      ],
      overviews: [
        { file: 'overview-titles', caption: 'The four text-free motion backgrounds with matching stills, and the eight title screens.' },
        { file: 'overview-social', caption: 'The eight text-free social stills, in square (1080 × 1080) and vertical (1080 × 1920).' },
      ],
      previews: [
        { file: 'inuse-countdown', caption: 'Countdown: a pack countdown playing in ProPresenter, with a close-up of the timer.' },
        { file: 'inuse-lowerthird', caption: 'Lower third: the Speaker lower third over a loop. "Example speaker" is sample text.' },
      ],
      previewNote: 'Frames from the RT.Animation promo video, recorded in ProPresenter from the actual pack files.',
      video: 'promo',
      videoPoster: 'inuse-countdown',
      links: [
        { label: 'Buy on Gumroad', href: 'https://animatrix186.gumroad.com/l/christmas-church-media-pack' },
        { label: 'Buy on Etsy', href: 'https://www.etsy.com/listing/4616209245/christmas-church-media-pack-with' },
      ],
    },
  },
  // Countdown Builder: released on Gumroad (first published Nov 26, 2026, $12). Feature list from the
  // owner's Gumroad listing; screenshots supplied by the owner (Dec 1, 2026). Role wording is Claude's
  // rewording, which the owner invited on Dec 1, 2026.
  {
    slug: 'countdown-builder',
    title: 'Countdown Builder for After Effects',
    status: 'real',
    published: true,
    summary: 'An After Effects script that turns any background into finished countdown comps in one click. On sale on Gumroad.',
    credit: 'Product & interface design', // short role for the project card (Dec 1, 2026), from the approved role
    year: 2026,
    role: 'Product concept, feature and interface design, testing, packaging and Gumroad release. Script code developed with Claude.',
    tools: ['After Effects', 'Claude'],
    testedWith: ['After Effects 2023 (23.3), Windows', 'ProPresenter 22'],
    aiAssisted: false, // AI labels hidden for now at the owner's request (Dec 2, 2026); tools stay listed
    visual: 'final',
    imageAlt: 'Countdown Builder cover: a gold 00:24 countdown on a starry navy background next to the script panel',
    caseStudy: {
      cover: {
        caption: 'Product cover from the Gumroad listing: a countdown built by the script, with the Countdown Builder panel.',
      },
      blocks: [
        {
          id: 'overview',
          title: 'Project overview',
          text: [
            'Countdown Builder is an After Effects script for church media teams and editors. Pick a background (a looping video, a still or a comp), tick the lengths you need and click Build. It makes a finished comp for each length, with the timer already animated, and adds them to the Render Queue.',
            'Released on Gumroad in November 2026. It pairs with the Christmas Church Media Pack, whose looping backgrounds it was made for.',
          ],
        },
        {
          id: 'features',
          title: 'What it does',
          list: [
            'Any length: 1, 3, 5 or 10 minutes, or type your own (7, 2:30, 30s).',
            'Optional label above the timer, such as “Service begins in”.',
            'White or gold timer, any size, centered or in a lower or corner position.',
            'Uses any installed font: select a text layer and click once to copy its font.',
            'Loops short backgrounds so they fill the whole countdown.',
            'Holds on 0:00 at the end, so the screen never jumps back.',
            'Everything it builds is one undo (Ctrl+Z).',
          ],
        },
        {
          id: 'in-use',
          title: 'In After Effects',
          figures: [
            { file: 'ae-screenshot', caption: 'Countdown Builder 1.1 docked in After Effects 2023: a 2:30 countdown built over the Star Light loop, with the 1, 3 and 2:30 comps it made in the Project panel.', wide: true },
            { file: 'panel', caption: 'The script panel: durations, timer position, format, color, size, hold time, label, font, looping and Render Queue options.', small: true },
          ],
        },
        {
          id: 'role',
          title: 'My role and tools',
          role: true,
          text: ['I came up with the product, decided what it does and how the panel works, tested it in After Effects, packaged it with a 2-page quick-start guide and released it on Gumroad. The script code was developed with Claude.'],
        },
        {
          id: 'testing',
          title: 'Software and testing',
          list: [
            'Tested in After Effects 2023 (23.3) on Windows.',
            'Countdowns it renders play in ProPresenter 22.',
            'Not yet tested on Mac.',
          ],
        },
        {
          id: 'included',
          title: 'What’s included',
          list: [
            'CountdownBuilder_v1.1.jsx: the After Effects script, which runs as a window or a dockable panel.',
            '2-page quick-start guide (PDF).',
          ],
        },
      ],
      linksTitle: 'Get the script',
      links: [{ label: 'Buy on Gumroad ($12)', href: 'https://animatrix186.gumroad.com/l/countdown-builder' }],
    },
  },
  // Raf & Tre: owner-supplied details and promotional artwork (Dec 2, 2026); turnaround clips,
  // turnaround sheets, expression sheet and the lighthouse cove location added Dec 3, 2026. In development
  // (pre-production), so it sits with the concepts and carries the In development badge. The tools
  // are the owner's planned production workflow, not software already used to animate it. The owner's
  // AI disclosure is hidden for now at the owner's request (Dec 2, 2026).
  {
    slug: 'raf-and-tre',
    title: 'Raf & Tre: The Comical Adventures',
    status: 'in-development',
    published: true,
    summary: 'An original 2D comedy-adventure following two contrasting characters as they explore mysterious worlds and run into unexpected challenges.',
    role: 'Creator, character designer, visual development artist and storyboard artist.',
    credit: 'Creator & character designer',
    year: 2026,
    tools: [],
    aiAssisted: false,
    visual: 'final',
    visualNote: 'Promotional character artwork. The series itself is in pre-production.',
    imageAlt: 'Raf and Tre promotional artwork: two skull-headed cartoon characters in hoodies on a rocky coast at sunset, one blue and one red',
    caseStudy: {
      cover: {
        caption: 'Promotional artwork for Raf (blue) and Tre (red).',
      },
      blocks: [
        {
          id: 'overview',
          title: 'Project overview',
          text: [
            'Raf & Tre: The Comical Adventures is an original 2D animated comedy-adventure. It follows two contrasting characters as they explore mysterious worlds and run into unexpected challenges.',
            'The project pairs expressive character designs and bold colors with detached-limb construction, which keeps animation simpler while giving the series a distinctive look.',
          ],
        },
        {
          id: 'status',
          title: 'Status',
          list: [
            'In development: pre-production (2026).',
            'Current work: visual development, character refinement, style exploration and script development.',
            'Final vector assets, character rigs and animation are still in development.',
          ],
        },
        {
          id: 'characters',
          title: 'Meet Raf and Tre',
          figures: [
            { file: 'raf-turnaround-poster', video: 'raf-turnaround', caption: 'Raf: character turnaround.' },
            { file: 'tre-turnaround-poster', video: 'tre-turnaround', caption: 'Tre: character turnaround.' },
            { file: 'raf', caption: 'Raf: promotional artwork (blue).' },
            { file: 'tre', caption: 'Tre: promotional artwork (red).' },
          ],
        },
        {
          id: 'turnarounds',
          title: 'Character turnarounds',
          figures: [
            { file: 'raf-sheet', caption: 'Raf: character turnaround (8 views).', wide: true },
            { file: 'tre-sheet', caption: 'Tre: character turnaround (8 views).', wide: true },
          ],
        },
        {
          id: 'expressions',
          title: 'Expressions',
          figures: [
            { file: 'expressions', caption: 'Expression sheet: 10 expressions each for Raf and Tre.', wide: true },
          ],
        },
        {
          id: 'location',
          title: 'Locations',
          figures: [
            { file: 'location-lighthouse-cove', caption: 'Environment concept: lighthouse cove at sunset, a location in the series.', wide: true },
          ],
        },
        {
          id: 'role',
          title: 'My role',
          role: true,
          text: ['Art style: minimalist, modern cartoon, stylized vector art.'],
        },
        {
          id: 'workflow',
          title: 'Planned production workflow',
          list: [
            'Adobe Illustrator and Photoshop for vector assets and backgrounds.',
            'Adobe Animate and After Effects for character animation and compositing.',
            'Premiere Pro for editing.',
            'This is the planned pipeline for production; the animation has not been produced yet.',
          ],
        },
      ],
    },
  },
];

// Official logo: the geometric ivory RT. mark with the gold dot. Do not use the serif RT or RTA
// monograms in site assets (the Gemini logo-reveal clip used a serif RT, so it is not included).
//
// CONCEPTS & EXPLORATIONS. Concept previews, not finished or client work. Per the owner
// (Nov 27, 2026), AI labels are shown only in the Real Projects section; concepts carry none.
// Summaries follow the descriptions on the Gemini concept boards. Tools list only what was
// actually used to make the preview visuals; no animation software is claimed.
const CONCEPT = {
  status: 'concept',
  published: false, // hidden Dec 22, 2026 (owner approved): placeholders for unmade work
  role: 'Concept direction.',
  tools: [],
  aiAssisted: false,
  visual: 'ai-concept',
};

const concepts = [
  {
    ...CONCEPT,
    slug: 'identity-in-motion',
    title: 'Identity in Motion',
    summary: 'A planned 5-second logo reveal that takes the RT. mark apart and reassembles it with light and particles.',
  },
  {
    ...CONCEPT,
    slug: 'words-in-motion',
    title: 'Words in Motion',
    summary: 'A planned 5-second kinetic typography piece built around the tagline “Bringing Ideas to Motion”.',
  },
  {
    ...CONCEPT,
    slug: 'resonance-product-visualization',
    title: 'Resonance — Product Visualization',
    summary: 'A planned 10-second product spot for a pair of headphones, focused on materials, detail and smooth camera moves.',
  },
  {
    ...CONCEPT,
    slug: 'beyond-the-frame',
    title: 'Beyond the Frame',
    summary: 'A planned 15-second character animation about breaking through limits, with a runner bursting out of a frame.',
  },
  {
    ...CONCEPT,
    slug: 'on-air-motion-identity',
    title: 'On Air — Motion Identity',
    summary: 'A broadcast graphics package concept: logo bug, lower third, transitions and an end card for live and recorded video.',
  },
  {
    ...CONCEPT,
    slug: 'creative-showreel',
    title: 'RT.Animation — Creative Showreel',
    summary: 'A planned 60-second showreel. The board shows the intended layout; it will be cut from finished work once that work exists.',
  },
];

const meta = [...featured, ...concepts];

// Load assets from src/assets/projects (the folder may be empty).
const imagesCtx = require.context('../assets/projects', false, /\.(png|jpe?g|webp)$/i);
const videosCtx = require.context('../assets/projects', false, /\.preview\.(webm|mp4)$/i);
const mediaCtx = require.context('../assets/projects', false, /\.(webp|png|jpe?g|mp4|webm)$/i);

function tryGet(ctx, filename) {
  try {
    return ctx(`./${filename}`);
  } catch {
    return null;
  }
}

const firstOf = (ctx, slug, exts) => exts.map((e) => tryGet(ctx, `${slug}${e}`)).find(Boolean) || null;

// Width and height of each image (from scripts/media-sizes.js), so pages reserve the right space
// before it loads. Returns {} when unknown.
const sizeOf = (base, exts) => {
  const name = exts.map((e) => `${base}${e}`).find((n) => MEDIA_SIZES[n]);
  return name ? { width: MEDIA_SIZES[name][0], height: MEDIA_SIZES[name][1] } : {};
};

const resolveMedia = (slug, list) =>
  (list || [])
    .map((g) => ({
      ...g,
      src: firstOf(mediaCtx, `${slug}.${g.file}`, ['.webp', '.png', '.jpg']),
      ...sizeOf(`${slug}.${g.file}`, ['.webp', '.png', '.jpg']),
      // optional looping clip shown in place of the still (the still becomes its poster)
      videoSrc: g.video ? firstOf(mediaCtx, `${slug}.${g.video}`, ['.mp4', '.webm']) : null,
    }))
    .filter((g) => g.src);

const projects = meta
  .filter((p) => p.published)
  .map((p) => ({
    ...p,
    tools: p.tools || [],
    image: firstOf(imagesCtx, p.slug, ['.webp', '.png', '.jpg', '.jpeg']),
    imageSize: sizeOf(p.slug, ['.webp', '.png', '.jpg', '.jpeg']),
    thumb: firstOf(imagesCtx, p.slug, ['.card.webp']),
    blur: firstOf(imagesCtx, p.slug, ['.blur.webp', '.blur.png', '.blur.jpg']),
    preview: firstOf(videosCtx, p.slug, ['.preview.webm', '.preview.mp4']),
    visualNote: p.visualNote ?? VISUAL_SOURCES[p.visual] ?? null,
    caseStudy: p.caseStudy
      ? {
          ...p.caseStudy,
          previews: resolveMedia(p.slug, p.caseStudy.previews),
          overviews: resolveMedia(p.slug, p.caseStudy.overviews),
          blocks: p.caseStudy.blocks?.length
            ? p.caseStudy.blocks.map((bl) => ({ ...bl, figures: resolveMedia(p.slug, bl.figures) }))
            : null,
          videoPoster: p.caseStudy.videoPoster ? firstOf(mediaCtx, `${p.slug}.${p.caseStudy.videoPoster}`, ['.webp', '.png', '.jpg']) : null,
          video: p.caseStudy.video ? firstOf(mediaCtx, `${p.slug}.${p.caseStudy.video}`, ['.mp4', '.webm']) : null,
        }
      : null,
  }));

export const findProject = (slug) => projects.find((p) => p.slug === slug) || null;

export const realProjects = projects.filter((p) => p.status === 'real');
export const conceptProjects = projects.filter((p) => p.status === 'concept' || p.status === 'in-development');

export default projects;
