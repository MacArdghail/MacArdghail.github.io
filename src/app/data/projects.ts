export type Project = {
  slug: string;
  index: number;
  title: string;
  image: string;
  description: string;
  tags: string[];
  link?: string;
  year: number;
};

export const projects: Project[] = [
  {
    slug: 'travelmap',
    index: 1,
    title: 'travelmap.ie',
    image: '/travelmap.png',
    description:
      'Interactive map visualizing Irish travel advisories from the DFA. Tracks daily changes and shows which countries moved between warning levels.',
    tags: ['[angular]', '[leaflet.js]', '[dfa]', '[travel]'],
    link: 'https://travelmap.ie',
    year: 2026,
  },
  {
    slug: 'open-irish-rail',
    index: 2, 
    title: 'Irish Train Updates',
    image: '/open-irish-rail.png',
    description: 'Live Irish Rail service updates, sourced from their Twitter/X posts via a Nitter RSS feed — no Twitter/X account required.',
    tags: ['[fastapi]', '[vanilla js]', '[irish rail]'],
    link: 'https://open-irish-rail.vercel.app/',
    year: 2026,
  }
];

