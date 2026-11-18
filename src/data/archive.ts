// More work, shown under the case studies. Links point only to public places.
export type ArchiveItem = {
  title: string;
  blurb: string;
  tags: string[];
  group: 'Platforms and tools' | 'Open source';
  href?: string;
};

export const archive: ArchiveItem[] = [
  {
    title: 'IYF Ops',
    blurb: 'Work management for 15 departments: requests, weekly duties, events with playbooks, escalations and digests.',
    tags: ['Fastify', 'TypeScript', 'React'],
    group: 'Platforms and tools',
  },
  {
    title: 'Facilitator Dashboard',
    blurb: 'Scorecards, promotions, a person registry and imports for facilitators, built over Google Sheets.',
    tags: ['Apps Script', 'Google Sheets'],
    group: 'Platforms and tools',
  },
  {
    title: 'AI Operations Platform blueprint',
    blurb: 'Architecture for an AI-assisted operations app: verified limits, a D1 data model, cost model for 5,000 leaders and ADRs.',
    tags: ['Architecture', 'Cloudflare', 'LLM'],
    group: 'Platforms and tools',
  },
  {
    title: 'Book Distribution Sprint',
    blurb: 'A 4DX event tracker generated from code: dashboards, pledge register and weekly scoring, rebuilt safely.',
    tags: ['Sheets API', 'Node.js'],
    group: 'Platforms and tools',
  },
  {
    title: 'Account Switch for Claude Code',
    blurb: 'A VS Code extension for switching between Claude accounts from the status bar without logging out.',
    tags: ['VS Code', 'TypeScript', 'macOS'],
    group: 'Platforms and tools',
  },
  {
    title: 'MBO to MBP-10 order book',
    blurb: 'Rebuilds top-10 price-level snapshots from market-by-order events in Databento format.',
    tags: ['C++', 'Market data'],
    group: 'Open source',
    href: 'https://github.com/Praveen7j7/Blockhouse_QuantDevWork',
  },
  {
    title: 'Realtime video chat',
    blurb: 'Peer-to-peer video and audio between two users: Socket.io signalling on Render, React client on Vercel.',
    tags: ['WebRTC', 'Socket.io', 'React', 'Node.js'],
    group: 'Open source',
    href: 'https://video-chat2user-ynu1.vercel.app/',
  },
  {
    title: 'ShrinkURL',
    blurb: 'Create, manage and track short links, with JWT auth, REST APIs on PostgreSQL via Drizzle and a Dockerised backend.',
    tags: ['React', 'Express', 'PostgreSQL', 'Docker'],
    group: 'Open source',
    href: 'https://github.com/Praveen7j7/URLShortner',
  },
  {
    title: 'Voice-enabled e‑commerce',
    blurb: 'A store you can drive by voice (search, cart, checkout) with Razorpay payments, JWT auth and an admin portal.',
    tags: ['React', 'Express', 'MongoDB', 'Web Speech API'],
    group: 'Open source',
    href: 'https://ai-driven-ecommerce-website.vercel.app/',
  },
  {
    title: 'Stock market prediction',
    blurb: 'Time-series forecasting of stock prices with regression and LSTM models.',
    tags: ['Python', 'ML'],
    group: 'Open source',
    href: 'https://github.com/Praveen7j7/StockMarketPrediction',
  },
  {
    title: 'User dashboard portal',
    blurb: 'A user management dashboard built as a take-home assignment.',
    tags: ['React', 'JavaScript'],
    group: 'Open source',
    href: 'https://github.com/Praveen7j7/TacniqueAssignment-UserDashboardPortal-',
  },
  {
    title: 'DSA practice',
    blurb: 'Data structures and algorithms worked through in C++.',
    tags: ['C++', 'Algorithms'],
    group: 'Open source',
    href: 'https://github.com/Praveen7j7/dsaRevision',
  },
];
