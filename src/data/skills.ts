// Every skill is backed by where it was used. `icon` is a Simple Icons slug.
export type Use = { where: string; what: string };
export type Skill = { key: string; label: string; icon?: string; ui?: string; uses: Use[] };
export type Group = { name: string; skills: Skill[] };

export const skillGroups: Group[] = [
  {
    name: 'Backend',
    skills: [
      { key: 'nestjs', label: 'NestJS', icon: 'nestjs', uses: [
        { where: 'Dentalkart', what: 'Return, order, cart, order-tracking and notification services.' },
        { where: 'Dentalkart', what: 'Automated replacement and repair orders across five of them in one release.' },
      ] },
      { key: 'node', label: 'Node.js', icon: 'nodedotjs', uses: [
        { where: 'Sadhana Record', what: 'The API and scheduled jobs on Cloudflare Workers.' },
        { where: 'IYF Ops', what: 'A Fastify API for 15 departments with a repository layer over Google Sheets.' },
        { where: 'Handbook', what: 'The static site build, cross-reference linker and checks.' },
      ] },
      { key: 'ts', label: 'TypeScript', icon: 'typescript', uses: [
        { where: 'Dentalkart', what: 'Every backend service I work in, plus the admin panel and the storefront.' },
        { where: 'IYF Ops', what: 'Pure domain rules, services and routes, fully typed.' },
      ] },
      { key: 'apis', ui: 'plugs-connected', label: 'REST APIs and webhooks', uses: [
        { where: 'Exotel', what: 'SMS, voice and OTP APIs integrated into client apps and CRMs, with webhook events.' },
        { where: 'Dentalkart', what: 'Direct WhatsApp sending to the Meta Cloud API, with a signed status webhook and retries sorted by error code.' },
        { where: 'Dentalkart', what: 'Refund status driven by Razorpay and Cashfree webhooks.' },
        { where: 'Dentalkart', what: 'Call logs from Zoho Voice webhooks, with a scheduled reconcile for any that are missed.' },
      ] },
      { key: 'sql', label: 'SQL and data modelling', icon: 'mysql', uses: [
        { where: 'Dentalkart', what: 'MySQL schemas per service; new tables added alongside, behind switches.' },
        { where: 'Dentalkart', what: 'Grouped queries and three online indexes that fixed an admin list reading the whole table.' },
        { where: 'Sadhana Record', what: 'D1 (SQLite) system of record with 77 migrations and audited query plans.' },
        { where: 'ShrinkURL', what: 'PostgreSQL through Drizzle ORM.' },
      ] },
      { key: 'php', label: 'PHP', icon: 'php', uses: [
        { where: 'Exotel', what: 'CRM integrations and dashboards built to each client’s requirements.' },
      ] },
      { key: 'mongo', label: 'MongoDB', icon: 'mongodb', uses: [
        { where: 'Voice-enabled e‑commerce', what: 'Products, carts, orders and an admin portal on Express and MongoDB.' },
      ] },
    ],
  },
  {
    name: 'Frontend',
    skills: [
      { key: 'react', label: 'React and Next.js', icon: 'react', uses: [
        { where: 'Dentalkart', what: 'Storefront return and tracking pages, admin redispatch and refund screens.' },
        { where: 'Dentalkart', what: 'Logistics case screen with a live shipment journey and a failed-delivery distance check.' },
        { where: 'Exotel', what: 'Client dashboards in React.' },
        { where: 'Projects', what: 'Voice-enabled store, realtime video chat and ShrinkURL.' },
      ] },
      { key: 'svelte', label: 'Svelte 5', icon: 'svelte', uses: [
        { where: 'Sadhana Record', what: 'Role-based PWA with a 60 KB startup budget and lazy screens per role.' },
      ] },
      { key: 'pwa', ui: 'device-mobile', label: 'PWA and Web Push', uses: [
        { where: 'Sadhana Record', what: 'Offline shell, a nightly push to every member, and a Play Store package.' },
        { where: '6S Planner', what: 'Offline-ready planner with reports exported to PDF.' },
      ] },
      { key: 'rtc', label: 'WebRTC and Socket.io', icon: 'webrtc', uses: [
        { where: 'Video chat', what: 'Peer-to-peer video with Socket.io signalling, deployed on Render and Vercel.' },
      ] },
      { key: 'css', label: 'CSS and design systems', icon: 'tailwindcss', uses: [
        { where: 'Every project', what: 'Responsive from 280 px foldables to ultrawide, in light and dark.' },
        { where: 'This site', what: 'Astro and Tailwind, with a Three.js scene that loads only after the page is visible.' },
      ] },
    ],
  },
  {
    name: 'Platform',
    skills: [
      { key: 'cloudflare', label: 'Cloudflare Workers, D1, Pages', icon: 'cloudflare', uses: [
        { where: 'Sadhana Record', what: 'Sized for 2,000 to 5,000 members inside the free plan.' },
        { where: '6S Planner', what: 'Pages Functions and D1 with optimistic concurrency.' },
        { where: 'Preacher Library', what: 'Static site with middleware, built only from reviewed pages.' },
      ] },
      { key: 'krakend', ui: 'tree-structure', label: 'API gateways', icon: 'krakend', uses: [
        { where: 'Dentalkart', what: 'KrakenD routes and permissions for returns, order tracking and admin tools.' },
        { where: 'Dentalkart', what: '16+ service keys added at the gateway by rule, only on routes that require login, so none are sent from browser code.' },
      ] },
      { key: 'logs', ui: 'pulse', label: 'Logging and monitoring', uses: [
        { where: 'Dentalkart', what: 'About 226 named log events traceable by order, return, refund and AWB, with retention raised from 1 to 90 days.' },
        { where: 'Dentalkart', what: 'One structured log line per request, with phone numbers, emails and free text masked.' },
        { where: 'Sadhana Record', what: 'A release gate that compares the build with live before shipping.' },
      ] },
      { key: 'aws', ui: 'cloud', label: 'AWS EventBridge, SQS, Lambda', uses: [
        { where: 'Dentalkart', what: 'The event bus, queue and Lambda in front of the notification service; direct WhatsApp sending built behind them with no producer change (rollout pending).' },
        { where: 'Dentalkart', what: 'ECS, SSM and CloudWatch: keys held server-side and incidents traced from logs.' },
      ] },
      { key: 'linux', label: 'Linux, Nginx, Docker', icon: 'docker', uses: [
        { where: 'Exotel', what: 'Linux and Nginx deployments and production support through go-live.' },
        { where: 'ShrinkURL', what: 'Containerised backend for portable deploys.' },
      ] },
      { key: 'ci', label: 'CI/CD', icon: 'gitlab', uses: [
        { where: 'This site', what: 'GitHub Actions builds and publishes it on every push.' },
        { where: 'Sadhana Record', what: 'A release gate that compares the build with live before shipping.' },
      ] },
      { key: 'voice', ui: 'phone-call', label: 'Telephony and IVR', uses: [
        { where: 'Exotel', what: 'IVR flows, auto-dialers, voice blasts and click-to-call for enterprise clients.' },
        { where: 'Dentalkart', what: 'Click-to-call with Zoho Voice on returns and refunds, with recordings behind login.' },
      ] },
    ],
  },
  {
    name: 'Quality',
    skills: [
      { key: 'e2e', ui: 'browser', label: 'Browser testing', uses: [
        { where: 'Sadhana Record', what: '1,809 checks across every role and 11 screen widths.' },
        { where: 'Handbook', what: 'A 128-screenshot visual matrix on every build.' },
      ] },
      { key: 'unit', label: 'Unit and integration tests', icon: 'vitest', uses: [
        { where: 'Sadhana Record', what: '30 server suites for access rules, ownership and scoring.' },
        { where: 'Dentalkart', what: '76 unit tests for the WhatsApp sender: client, payloads, error sorting, retries, webhook and routing.' },
        { where: 'Voice-enabled e‑commerce', what: 'Jest, Mocha and Cypress, with GitHub Actions.' },
      ] },
      { key: 'perf', ui: 'gauge', label: 'Load and performance', uses: [
        { where: 'Sadhana Record', what: 'Load test of 2,000 seeded members; one query cut from 2,111 rows to 116.' },
      ] },
      { key: 'dsa', label: 'C++ and algorithms', icon: 'cplusplus', uses: [
        { where: 'LeetCode', what: 'Top 5% in a weekly contest; 500+ problems solved.' },
        { where: 'Order book', what: 'MBO to MBP-10 reconstruction from market data.' },
      ] },
    ],
  },
];
