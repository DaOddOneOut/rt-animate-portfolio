// Icons live in public/toolbox-icons (not /icons, which many Apache servers alias to their own icon set).
// Tools Rich uses, grouped for the About page Toolbox. Only software he actually works with.
// Percent / pip proficiency ratings were removed in Phase 1 because they could not be verified.
// Expanded Dec 1, 2026 (owner-approved) from his resume and 3D & Motion work. Blender (icon 5) and
// Toon Boom are left out for now at the owner's request. AI tools stay off the Toolbox: AI labels
// appear only in the Real Projects section.
export const skillGroups = [
  {
    group: 'Motion & 2D',
    items: [
      { name: 'After Effects', icon: '/toolbox-icons/skill_icon_1.webp' },
      { name: 'Animate', icon: '/toolbox-icons/skill_icon_animate.webp' },
    ],
  },
  {
    group: '3D',
    items: [
      { name: 'Cinema 4D', icon: '/toolbox-icons/skill_icon_4.webp' },
      { name: 'Marvelous Designer', icon: '/toolbox-icons/skill_icon_9.webp' },
    ],
  },
  {
    group: 'Design',
    items: [
      { name: 'Illustrator', icon: '/toolbox-icons/skill_icon_2.webp' },
      { name: 'Photoshop', icon: '/toolbox-icons/skill_icon_3.webp' },
    ],
  },
  {
    group: 'Video & audio',
    items: [
      { name: 'Premiere Pro', icon: '/toolbox-icons/skill_icon_6.webp' },
      { name: 'Audition', icon: '/toolbox-icons/skill_icon_audition.webp' },
    ],
  },
  {
    group: 'Web',
    items: [
      { name: 'React', icon: '/toolbox-icons/skill_icon_8.webp' },
      { name: 'JavaScript', icon: '/toolbox-icons/skill_icon_7.webp' },
    ],
  },
];

const skills = skillGroups.flatMap((g) => g.items);
export default skills;
