// Everything you'd want to edit lives in this file.
// Text marked TODO is a placeholder: replace it with your own.

export type Link = { label: string; href: string };

export const profile = {
  name: 'Leah Song',
  tagline: 'Computer science at Duke. Product, design & content.',
  bio: [
    "I'm a computer science student at Duke University interested in product, design, and content.",
    "I grew up across three countries and have lived on my own since 13, which taught me to adapt quickly and trust my own judgment.",
    'Most recently I worked in product at Cloudflare on the Data & Observability team. On campus I’m part of Duke Technology Scholars and Duke Student Government.',
    'I try to bring authenticity and a creative eye to everything I make.',
  ],
  facts: [
    { label: 'Studying', value: 'B.S. Computer Science, Duke ’28' },
    { label: 'Previously', value: 'Product @ Cloudflare' },
    { label: 'Home', value: 'Three countries and counting' },
  ],
  links: [
    { label: 'Email', href: 'mailto:leah.song@duke.edu' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/leah-song' },
    { label: 'GitHub', href: 'https://github.com/leah-song' },
    { label: 'Resume', href: '/resume.pdf' },
  ] as Link[],
};

export const experience = [
  {
    role: 'Product Manager Intern',
    org: 'Cloudflare',
    team: 'Data & Observability',
    location: 'Austin, TX',
    dates: 'May 2026 – Present',
    summary:
      'Product for Cloudflare Notifications: how customers find, manage, and receive alerts about their sites.',
    points: [
      'Standardized webhook notifications across 80+ alert types and 40 teams, fixing inconsistent formatting and cutting user actions and alert content by 80%.',
      'Analyzed reliability tradeoffs across 7 receiving platforms to keep alert delivery consistent for 16K+ endpoints.',
      'Redesigned the Notifications dashboard with zone filters and search to make alerts easier to find and manage.',
    ],
  },
  {
    role: 'Research Intern',
    org: 'Stony Brook University',
    team: '',
    location: 'Stony Brook, NY',
    dates: 'June – August 2025',
    summary:
      'Built an iOS diagnostic app for early acoustic neuroma detection using digital image speckle correlation.',
    points: [
      'Defined photo-capture flows so non-clinical users could position patients consistently and get reliable results.',
      'Built Python + OpenCV pipelines for real-time image processing, contour analysis, and heatmap generation.',
    ],
  },
];

export const skills = [
  { label: 'Languages', items: ['Java', 'Python', 'SQL', 'JavaScript', 'TypeScript', 'HTML/CSS', 'Go'] },
  { label: 'Frameworks', items: ['React', 'React Native', 'Expo', 'Node.js'] },
  { label: 'Tools', items: ['Git', 'GitLab CI', 'Xcode', 'Figma', 'Airtable'] },
];

export const leadership = [
  'Duke Technology Scholars (VP, Interview Lab)',
  'Resident Assistant',
  'Duke Student Government',
];

export const projects = [
  {
    kind: 'App',
    title: 'StoryCut',
    dates: 'July – August 2026',
    pitch:
      'An AI-driven video editing app for iOS, Android, and web that turns a camera roll into finished stories.',
    role: 'Product, design & engineering',
    details: [
      'Defined product requirements and user flows across three platforms.',
      'Built clip search with custom query parsing and 8-signal relevance ranking.',
    ],
    tools: ['React Native', 'Expo', 'TypeScript', 'Zustand'],
    links: [{ label: 'Code', href: 'https://github.com/leah-song/storycut' }] as Link[],
    image: '', // e.g. '/projects/storycut.png' in /public
  },
  {
    kind: 'Research',
    title: 'Neuroscience of Bilingualism',
    dates: 'August 2023 – February 2024',
    pitch: 'Studied how bilingualism shows up in brain structure using MRI data.',
    role: 'Research assistant',
    details: [
      'Built a Bash pipeline that scaled structural MRI analysis across 92 datasets.',
      'Ran statistical analyses on psychometric survey data to evaluate construct reliability.',
    ],
    tools: ['Bash', 'FSL', 'FreeSurfer'],
    links: [] as Link[], // TODO: add a paper or poster link if you have one
    image: '',
  },
  {
    kind: 'Platform',
    title: 'DTS Mentor Matching',
    dates: 'January – May 2026',
    pitch:
      'A mentor-matching platform for Duke Technology Scholars connecting 1,000+ students, alumni, and industry leaders.',
    role: 'Product lead',
    details: [
      'Turned a 1,000+ email outreach workflow into one click, saving 10+ hours a week.',
      'Ran weekly stakeholder meetings and wrote the guide for non-technical admins.',
    ],
    tools: ['Airtable', 'Fillout'],
    links: [] as Link[],
    image: '',
  },
];

// Upload videos to YouTube (or Vimeo) and paste the video ID here.
// For https://www.youtube.com/watch?v=dQw4w9WgXcQ the ID is "dQw4w9WgXcQ".
export const films = [
  { title: 'TODO: Film title', note: 'TODO: One line about it', youtubeId: '' },
  { title: 'TODO: Film title', note: 'TODO: One line about it', youtubeId: '' },
  { title: 'TODO: Film title', note: 'TODO: One line about it', youtubeId: '' },
];
