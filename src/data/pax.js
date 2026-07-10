// The six LatPax "pax" — the product catalogue for the whole site.
// Each pack maps to one of the six mockup images in /public and gets its own
// accent colour, drawn from the template's bold palette (red-led). Colour
// utility classes (pack-accent--<color>) live in src/styles/overrides.css.

export const PAX = [
  {
    slug: 'adobe-pack',
    name: 'Adobe Pack',
    tag: 'PSD & AI Templates',
    color: 'red',
    hex: '#f5333b',
    image: '/Adobe_Pack_1.png',
    price: '$29',
    blurb:
      'A loaded bag of layered PSD & AI templates — posters, mockups, and print-ready artwork you can recolor and ship in minutes.',
    contents: [
      '120+ layered PSD templates',
      'Editable Illustrator vectors',
      'Smart-object mockups',
      'Print-ready CMYK exports',
    ],
  },
  {
    slug: 'dev-pack',
    name: 'Dev Pack',
    tag: 'Website Source Code',
    color: 'yellow',
    hex: '#f5c518',
    image: '/Dev_Pack_1.png',
    price: '$39',
    blurb:
      'Production-grade website source code, components and API starters. Clone a repo, wire it up, and your next build is already halfway done.',
    contents: [
      'React + Vite starter repos',
      '40+ copy-paste components',
      'REST & webhook boilerplate',
      'Deployment configs included',
    ],
  },
  {
    slug: 'social-pack',
    name: 'Social Pack',
    tag: 'Social Media Templates',
    color: 'blue',
    hex: '#2e8bff',
    image: '/Social_Pack_1.png',
    price: '$24',
    blurb:
      'Thumb-stopping social templates for every feed — posts, stories, reels covers and ad creatives built to rack up the likes.',
    contents: [
      '200+ post & story templates',
      'Reel & short-form covers',
      'Ad creative frameworks',
      'Editable in Figma & Canva',
    ],
  },
  {
    slug: 'ui-ux-pack',
    name: 'UI/UX Pack',
    tag: 'Figma UI Kits',
    color: 'purple',
    hex: '#b23cf0',
    image: '/UI_UX_Pack_1.png',
    price: '$34',
    blurb:
      'A full design system in a bag — Figma UI kits, components and flows with auto-layout and variables wired up and ready to design.',
    contents: [
      'Complete Figma design system',
      'Auto-layout components',
      'Light & dark variables',
      '60+ ready-made screens',
    ],
  },
  {
    slug: 'video-pack',
    name: 'Video Pack',
    tag: 'Video & Motion Assets',
    color: 'orange',
    hex: '#ff6a2b',
    image: '/Video_Pack_1.png',
    price: '$44',
    blurb:
      'Motion-ready video assets — transitions, LUTs, lower-thirds and sound FX to make every edit hit like a premiere.',
    contents: [
      'Premiere & After Effects presets',
      'Cinematic LUT collection',
      'Animated lower-thirds',
      'Royalty-free SFX library',
    ],
  },
  {
    slug: 'consultant-pack',
    name: 'Consultant Pack',
    tag: 'Strategy & Playbooks',
    color: 'green',
    hex: '#22c55e',
    image: '/Latpax_Green_1.png',
    price: '$49',
    blurb:
      'The brains of the lineup — strategy playbooks, pitch decks and frameworks that turn a rough idea into a plan clients say yes to.',
    contents: [
      'Pitch & proposal decks',
      'Growth strategy playbooks',
      'Client onboarding kits',
      'Notion planning templates',
    ],
  },
]

export const packBySlug = (slug) => PAX.find((p) => p.slug === slug)

export default PAX
