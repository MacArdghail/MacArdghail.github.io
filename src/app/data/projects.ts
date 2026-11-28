export type Project = {
  slug: string;
  index: number;
  title: string;
  image: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
  writeup?: string;
  archived?: boolean;
  year: number;
};

export const projects: Project[] = [
  {
    slug: 'travelmap',
    index: 1,
    title: 'travelmap.ie',
    image: '/travelmap.png',
    description:
      'Interactive world map of the DFA\'s travel advice for 212 destinations, updated automatically every day by a GitHub Actions pipeline. Tracks which countries move between warning levels. 64k Google impressions and 950 clicks in the last 6 months.',
    tags: ['[angular]', '[leaflet.js]', '[dfa]', '[travel]'],
    link: 'https://travelmap.ie',
    github: 'https://github.com/MacArdghail/irish-travel-advice-mapped',
    writeup: 'https://github.com/MacArdghail/irish-travel-advice-mapped/blob/main/travelmap.pdf',
    year: 2026,
  },
  {
    slug: 'open-irish-rail',
    index: 2, 
    title: 'Irish Train Updates [archived]',
    image: '/open-irish-rail.png',
    description: 'Live Irish Rail service updates without a Twitter/X account, read from their posts through a Nitter RSS feed and served by a FastAPI back end. Archived: the Nitter feeds it relied on went offline, so it no longer gets updates. A lesson in building on an unofficial data source.',
    tags: ['[fastapi]', '[vanilla js]', '[irish rail]'],
    github: 'https://github.com/MacArdghail/open-irish-rail',
    archived: true,
    year: 2026,
  }
];

