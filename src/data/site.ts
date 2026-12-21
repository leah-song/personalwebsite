// Everything you'd want to edit lives in this file.
// Text marked TODO is a placeholder: replace it with your own.

export type Link = { label: string; href: string };

export const profile = {
  name: 'Leah Song',
  tagline: 'Computer science at Duke. Product, design & content.',
  // The big headline. Words wrapped in *asterisks* show in the red italic accent.
  headline: 'I build products, *design* how they feel, and film the moments in between.',
  intro:
    "I'm a computer science student at Duke interested in product, design, and content. I grew up across three countries and have lived on my own since 13, so I've learned to adapt fast and trust my own judgment.",
  // Your photo: add it to /public (e.g. /public/me.jpg) and set photo: '/me.jpg'.
  photo: '/me.jpg',
  photoAlt: 'Leah Song',
  photoCaption: ['Leah Song', 'Duke University'],
  bio: [
    'Most recently I worked in product at Cloudflare on the Data & Observability team, making alerts easier to find, manage, and trust.',
    'I bring a global perspective and a creative, authentic eye to everything I make. From school to work and campus organizations, I care about capturing the process and sharing my thoughts as much as I do about the final delivery.',
  ],
  facts: [
    { label: 'Studying', value: 'B.S. Computer Science, Duke ’28' },
    { label: 'Previously', value: 'Product @ Cloudflare' },
    { label: 'Home', value: 'Three countries and counting' },
    {
      label: 'Involved in',
      value: 'Duke Technology Scholars (VP, Interview Lab) · Duke Student Government · Resident Assistant',
    },
  ],
  links: [
    { label: 'Email', href: 'mailto:leah.song@duke.edu' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/leah-song' },
    { label: 'GitHub', href: 'https://github.com/leah-song' },
    { label: 'Substack', href: 'https://leahsng.substack.com' },
  ] as Link[],
  footerLine: 'Always happy to talk product, design, or tech.',
};

// The four numbered columns under the hero.
export const pillars = [
  { title: 'Product', text: 'Talking to users, writing specs, and measuring whether the thing worked.' },
  { title: 'Design', text: 'Flows and interfaces that feel obvious, down to the empty states.' },
  { title: 'Tech', text: 'Shipping real software: mobile apps, data pipelines, and tools people use.' },
];

// The "Right now" panel. Keep it to about four short lines.
export const now = [
  'Building StoryCut, an AI-driven editing app for creators',
  'Learning moving image practices at Duke',
  'Occasionally making content and writing on Substack',
  'Planning to return to Cloudflare as a PM intern (summer 2027)',
];

export const experience = [
  {
    role: 'Product Manager Intern',
    org: 'Cloudflare',
    team: 'Data & Observability',
    location: 'Austin, TX',
    dates: '2026',
    summary:
      'Product for Cloudflare Notifications: how customers find, manage, and receive alerts about their sites.',
    points: [
      'Standardized webhook notifications across 80+ alert types and 40 teams, cutting user actions and alert content by 80%.',
      'Analyzed reliability tradeoffs across 7 receiving platforms to keep alert delivery consistent for 16K+ endpoints.',
      'Redesigned the Notifications dashboard with zone filters and search.',
    ],
    highlight: '80+ alert types · 40 teams · 16K+ endpoints',
  },
  {
    role: 'Research Intern',
    org: 'Stony Brook University',
    team: 'Research',
    location: 'Stony Brook, NY',
    dates: '2025',
    summary:
      'Built an iOS diagnostic app for early acoustic neuroma detection using digital image speckle correlation.',
    points: [
      'Defined photo-capture flows so non-clinical users could position patients consistently.',
      'Built Python + OpenCV pipelines for real-time image processing, contour analysis, and heatmaps.',
    ],
    highlight: 'iOS · Python · OpenCV',
  },
];

export const skills = [
  { label: 'Languages', items: ['Java', 'Python', 'SQL', 'JavaScript', 'TypeScript', 'HTML/CSS', 'Go'] },
  { label: 'Frameworks', items: ['React', 'React Native', 'Expo', 'Node.js'] },
  { label: 'Tools', items: ['Git', 'GitLab CI', 'Xcode', 'Figma', 'Airtable'] },
];

export const projects = [
  {
    kind: 'App',
    year: '2026',
    title: 'StoryCut',
    pitch:
      'An AI-driven video editing app for iOS, Android, and web. I defined the product requirements and user flows, and built clip search with custom query parsing and 8-signal relevance ranking.',
    highlight: 'React Native · Expo · TypeScript',
    links: [{ label: 'Code', href: 'https://github.com/leah-song/storycut' }] as Link[],
  },
  {
    kind: 'Platform',
    year: '2026',
    title: 'DTS Mentor Matching',
    pitch:
      'A mentor-matching platform for Duke Technology Scholars connecting 1,000+ students, alumni, and industry leaders. I led the product and wrote the guide for non-technical admins.',
    highlight: '1,000+ emails → one click · 10+ hours saved a week',
    links: [] as Link[],
  },
  {
    kind: 'Research',
    year: '2023',
    title: 'Neuroscience of Bilingualism',
    pitch:
      'Studied how bilingualism shows up in brain structure. I built a Bash pipeline that scaled structural MRI analysis and ran statistical analyses on survey data.',
    highlight: '92 MRI datasets processed automatically',
    links: [] as Link[], // TODO: add a paper or poster link if you have one
  },
];

// Your Substack. The Writing section shows your latest posts from it automatically.
export const writing = {
  substackUrl: 'https://leahsng.substack.com',
  count: 3,
};

// Upload videos to YouTube (or Vimeo) and paste the video ID here.
// For https://www.youtube.com/watch?v=dQw4w9WgXcQ the ID is "dQw4w9WgXcQ".
export const films = [
  { title: 'TODO: Film title', meta: '2026 · 0 MIN', youtubeId: '' },
  { title: 'TODO: Film title', meta: '2025 · 0 MIN', youtubeId: '' },
  { title: 'TODO: Film title', meta: '2025 · 0 MIN', youtubeId: '' },
];
