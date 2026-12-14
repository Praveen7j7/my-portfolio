// Everything personal lives here. Lines marked CONFIRM are best guesses; check them before sharing.
export const profile = {
  name: 'Praveen Jha',
  role: 'Software engineer',
  focus: 'backend and full stack',
  location: 'New Delhi, India',
  // Shown as a small line in the hero, e.g. 'open to new roles'. Empty hides it.
  availability: '',
  email: 'praveenj811@gmail.com', // CONFIRM: the address recruiters should use
  links: {
    github: 'https://github.com/Praveen7j7',
    gitlab: 'https://gitlab.com/praveenjha',
    linkedin: 'https://www.linkedin.com/in/praveenjha07/',
    leetcode: 'https://leetcode.com/u/Akdhoksaja/',
  },
  description:
    'Praveen Jha is a software engineer building backend and full-stack systems with NestJS, Cloudflare Workers, React and Svelte.',
};

export type Job = {
  org: string;
  role: string;
  when: string;
  where: string;
  // Company website, and a logo file name in src/assets/logos (without .svg). No logo shows initials.
  url?: string;
  logo?: string;
  summary: string;
  points: string[];
  // Contribution counts from the GitLab history of the repositories worked in.
  activity?: {
    stats: { value: string; label: string }[];
    months: { m: string; n: number; partial?: boolean }[];
    note: string;
  };
};

export const experience: Job[] = [
  {
    org: 'Dentalkart',
    role: 'Software Engineer',
    when: 'Jun 2026 to now', // CONFIRM start month (Exotel ended May 2026)
    where: 'New Delhi',
    url: 'https://www.dentalkart.com',
    logo: 'dentalkart',
    summary: 'Dentalkart is an online store for dental products and equipment, used by dentists and clinics across India. Its platform is NestJS microservices behind KrakenD gateways, with an AWS event bus for notifications.',
    points: [
      'Replaced the outside WhatsApp chain (LimeChat, then Karix, then Meta) for about 74,000 order updates a week with direct sending to the Meta Cloud API inside the notification service, behind the existing EventBridge, SQS and Lambda path, so no producer service changed.',
      'Built it with a route per event for a gradual move, retries sorted by Meta error code (six steps within 12 hours), atomic claims so two servers never send the same message, a signed status webhook and 76 unit tests.',
      'Audited the old vendor before replacing it: 122 automation flows, 2,766 templates, 30 WhatsApp accounts and the caller code in five services. Recovered the mapping of 97 events to 95 templates and recreated every template on our own Meta account.',
      'Automated return, replacement and repair orders end to end across seven services, from the website and admin panel to the order and cart services.',
      'Built fair auto-assignment of return requests, refunds that start the moment an agent approves them for prepaid and cash-on-delivery orders, live refund status from Razorpay and Cashfree webhooks, and a guard against duplicate refunds.',
      'Removed 16+ service keys from the admin panel’s browser code: the KrakenD gateway now adds each key server-side, by rule, only on routes that require login. Closed a public endpoint that exposed customer contact details, and added a permission per logistics action.',
      'Rebuilt return-service logging into about 226 structured events traceable by order, return, refund and AWB, raised retention from 1 to 90 days, and traced production incidents (failed photo uploads, missing notifications, stuck refunds) to root cause from CloudWatch.',
      'Built the logistics case screen: a shipment journey from order to delivery, a location check on failed delivery attempts, and the customer’s support conversations and contact count beside the case. Added click-to-call with Zoho Voice to returns and refunds.',
      'Fixed an admin page that never loaded with grouped queries and online indexes, and backfilled warranty months for 14,678 products in 51 minutes with every write verified.',
      'Took 50 tickets to production across the storefront, the admin panel, two API gateways and six backend services.',
    ],
    activity: {
      stats: [
        { value: '139', label: 'commits' },
        { value: '58', label: 'merge requests merged to main' },
        { value: '11', label: 'repositories' },
        { value: '50', label: 'Jira tickets live' },
      ],
      months: [
        { m: 'Jul', n: 1 },
        { m: 'Aug', n: 8 },
        { m: 'Sep', n: 10 },
        { m: 'Oct', n: 38 },
        { m: 'Nov', n: 53 },
        { m: 'Dec', n: 29, partial: true },
      ],
      note: 'Commits per month, counted from the GitLab history of the Dentalkart repositories I work in, 23 Jul to 11 Dec 2026. December runs to the 11th.',
    },
  },
  {
    org: 'Exotel',
    role: 'Integration and Customization Engineer',
    when: 'Sep 2025 to May 2026',
    where: 'Gurugram',
    url: 'https://exotel.com',
    logo: 'exotel',
    summary: 'Exotel is a cloud communications company that provides SMS, voice and OTP APIs to enterprise customers.',
    points: [
      'Integrated SMS, voice and OTP APIs into client applications and CRMs, and built CRM integrations and dashboards in PHP and React.',
      'Built and customised IVR flows, auto-dialers, voice blasts and click-to-call modules for call automation at scale.',
      'Debugged production API and webhook issues from logs and request flows, and handled Linux and Nginx deployments through go-live.',
      'Delivered for enterprise clients including Cars24, SBI Securities and Birla Group.', // CONFIRM client names are OK to publish
    ],
  },
  {
    org: 'ITJOBXS',
    role: 'Software Development Engineer Intern',
    when: 'Mar 2025 to Aug 2025',
    where: 'Gurugram',
    url: 'https://itjobxs.com',
    summary: 'ITJOBXS is a hiring and interview-preparation platform.',
    points: [
      'Added authentication and verification workflows with reCAPTCHA that cut spam sign-ups.',
      'Built an end-to-end MERN e‑commerce application: frontend, backend APIs and database design.',
    ],
  },
];

export const education = {
  degree: 'B.Tech, Computer Science and Engineering',
  school: 'Netaji Subhas University of Technology, Delhi',
  when: '2021 to 2025',
};

export const recognition = [
  { value: 'Top 5%', label: 'global rank in a LeetCode weekly contest, 1,543 of 35,000+' },
  { value: '500+', label: 'data structures and algorithms problems solved' },
];
