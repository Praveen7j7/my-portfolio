// More work, shown under the case studies. Links point only to public places.
export type ArchiveItem = {
  title: string;
  blurb: string;
  tags: string[];
  group: 'At Dentalkart' | 'Platforms and tools' | 'Open source';
  href?: string;
};

export const archive: ArchiveItem[] = [
  {
    title: 'Instant refunds on two payment gateways',
    blurb: 'Refunds start the moment an agent approves them, for prepaid and cash-on-delivery orders, and their status comes back from Razorpay and Cashfree webhooks.',
    tags: ['NestJS', 'Razorpay', 'Cashfree', 'Webhooks'],
    group: 'At Dentalkart',
  },
  {
    title: 'Calling provider migration',
    blurb: 'Replaced the old calling integration with Zoho Voice in the return service and the admin panel, with call logs by webhook and recordings behind login.',
    tags: ['Zoho Voice', 'NestJS', 'React'],
    group: 'At Dentalkart',
  },
  {
    title: 'In-house shipment tracking',
    blurb: 'Admin tracking moved from a third-party tracking API to the in-house carrier service, with loading, empty and error states for every case.',
    tags: ['React', 'NestJS', 'KrakenD'],
    group: 'At Dentalkart',
  },
  {
    title: 'Support history beside every order',
    blurb: 'Help desk tickets, WhatsApp, email and chat on the order and the shipment, newest first, plus a count of how often the customer has contacted us.',
    tags: ['Zoho Desk', 'SalesIQ', 'React'],
    group: 'At Dentalkart',
  },
  {
    title: 'Failed-delivery messages by reason',
    blurb: 'A failed-delivery email template for each courier reason, with a tracking link, and a WhatsApp confirmation when a reattempt is booked.',
    tags: ['Email', 'WhatsApp', 'NestJS'],
    group: 'At Dentalkart',
  },
  {
    title: 'An admin page that never loaded',
    blurb: 'Notification metrics read the whole table. One grouped query, a row cap and three indexes added online with no table lock made it load.',
    tags: ['MySQL', 'NestJS', 'Performance'],
    group: 'At Dentalkart',
  },
  {
    title: 'Warranty data for 14,678 products',
    blurb: 'Warranty months backfilled across the catalog from free text in about 51 minutes, every write checked, for warranty-only returns.',
    tags: ['Data migration', 'Scripting'],
    group: 'At Dentalkart',
  },
  {
    title: 'Production investigations',
    blurb: 'Root causes from CloudWatch for a photo-upload outage, 201 notifications across 17 shipments, a refund stuck as pending and late delivery-date alerts.',
    tags: ['CloudWatch', 'SQL', 'RCA'],
    group: 'At Dentalkart',
  },
  {
    title: 'A tracking link that always opens',
    blurb: 'Fixed blank tracking pages by retrying temporary errors, gave logged-out visitors a locked view, and made back buttons and refreshes keep their place.',
    tags: ['Next.js', 'React'],
    group: 'At Dentalkart',
  },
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
];

// Everything taken to production at Dentalkart, grouped by area. Featured work has its own case study.
export const shipped: { area: string; items: string[] }[] = [
  {
    area: 'Notifications and WhatsApp',
    items: [
      'Direct WhatsApp sending to the Meta Cloud API, replacing the outside vendor chain (case study; built, rollout next)',
      'All 27 "where is my order" customer messages in one approved source: 25 WhatsApp templates and 2 chatbot flows',
      'Admin settings for which tracking updates go out by email, SMS and WhatsApp',
      'Failed-delivery email flow with a template per reason and a tracking link',
      'Email mapping for "no attempt made", "out of delivery area" and OTP failure reasons',
      'WhatsApp confirmation when a reattempt is booked on a failed delivery or pickup',
      'Refund "bank details required" email and WhatsApp, and the accounts batch email',
      'Order update email: progress bar fix and a dark-mode layout that holds on phones',
      'Redesigned order-cancelled email',
      'SMS that showed a card logo instead of the Dentalkart logo',
      'Investigation of revised delivery-date alerts that were reported as not sent',
    ],
  },
  {
    area: 'Returns and refunds',
    items: [
      'Return journey: unified admin actions, status tracking, shipment journey and automatic replacement orders (case study)',
      'Refunds that start on approval across payment modes and both gateways',
      'Refund status synced from Razorpay and Cashfree webhooks',
      'Guard against duplicate refunds',
      'No repeat return request for an item already refunded',
      'Fair round-robin assignment of new return requests to agents',
      'Click-to-call with Zoho Voice, replacing the previous calling provider',
      'Structured logging, longer log retention and refund-failure alerts in the return service',
      'Sales against returns report in the new admin panel',
      'Coupon actions re-enabled for approved open refunds',
      'Return list that did not load after going back from item selection',
      'Tracking information that disappeared after refreshing the return page',
      'Validation message when only one attachment is added on a new return',
    ],
  },
  {
    area: 'Logistics and order tracking',
    items: [
      'Full shipment journey from order to delivery on the carrier shipment page (case study)',
      'Location check on failed delivery attempts, near or far at 1 km',
      'Admin tracking on the in-house carrier service instead of a third-party API, with loading, empty and error states',
      'Order details screen: clearer layout and hierarchy, with a redundant column removed',
      'Conversations tab with the customer\u2019s help desk history, one ticket open and the rest collapsed',
      'Conversations sub-tab with WhatsApp, email and chat on the shipment timeline',
      'Customer contact count on each shipment',
      'Search by alphanumeric shipment numbers',
      'Notification metrics page fixed with grouped queries and online indexes',
      'Regression and backward-compatibility check across order, shipment, tracking and conversations',
    ],
  },
  {
    area: 'Security, gateways and reliability',
    items: [
      'Every service key removed from the admin panel; the gateway adds them server-side (case study)',
      'Customer details removed from a public shipments endpoint, and key-only routes for the support chatbot',
      'Logistics pages behind the admin gateway with a permission per page and per action',
      'Order-tracking calls from the admin panel moved to authenticated gateway routes',
      'Audit of storefront keys sent from the browser, and the gateway change prepared',
      'Return photo upload outage traced to a credentials change, and fixed',
      'Notification trace for 17 shipments: 201 handed over, every failure explained',
      'Refund shown as pending after payment traced to a webhook race',
    ],
  },
  {
    area: 'Storefront and catalog',
    items: [
      'Tracking links that opened a blank page now retry temporary errors and show a locked view to visitors',
      'Back button on the tracking page after opening it from a tracking link',
      'Prepaid orders showed "keep ready" instead of the order amount',
      'Warranty months backfilled for 14,678 products',
    ],
  },
];
