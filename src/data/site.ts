// Everything you'd want to edit lives in this file.
// Text marked TODO is a placeholder: replace it with your own.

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
    { label: 'Studying', value: 'Computer Science, Duke' },
    { label: 'Previously', value: 'Product @ Cloudflare' },
    { label: 'Home', value: 'Three countries and counting' },
  ],
  links: [
    { label: 'Email', href: 'mailto:you@example.com' }, // TODO
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' }, // TODO
    { label: 'GitHub', href: 'https://github.com/your-handle' }, // TODO
    { label: 'Resume', href: '/resume.pdf' }, // TODO: drop resume.pdf into /public
  ],
};

export const experience = [
  {
    role: 'Product Manager Intern',
    org: 'Cloudflare',
    team: 'Data & Observability',
    dates: 'Summer 2026', // TODO
    summary:
      'TODO: One sentence on the product area you owned and who it was for.',
    points: [
      'TODO: What you shipped or drove, e.g. scoped and launched X for Y users.',
      'TODO: How you worked, e.g. ran customer interviews and wrote the PRD for Z.',
      'TODO: A result, with a number if you can share it.',
    ],
  },
];

export const leadership = ['Duke Technology Scholars', 'Duke Student Government'];

export const projects = [
  {
    kind: 'Research',
    title: 'TODO: Research project title',
    pitch: 'TODO: One line on the question you studied and what you found.',
    role: 'TODO: Your role',
    tools: ['TODO', 'Python'],
    links: [{ label: 'Paper', href: '#' }], // TODO
    image: '', // e.g. '/projects/research.png' in /public
  },
  {
    kind: 'App',
    title: 'StoryCut',
    pitch: 'TODO: One line on what the app does and who it is for.',
    role: 'Designer & developer',
    tools: ['Expo', 'React Native', 'Supabase', 'Cloudflare R2'],
    links: [
      { label: 'Try it', href: '#' }, // TODO
      { label: 'Code', href: '#' }, // TODO
    ],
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
