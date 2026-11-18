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
  summary: string;
  points: string[];
};

export const experience: Job[] = [
  {
    org: 'Dentalkart',
    role: 'Software Engineer',
    when: 'Jul 2026 to now', // CONFIRM start month
    where: 'New Delhi',
    summary: 'E‑commerce platform for dental supplies, built as NestJS microservices behind KrakenD gateways.',
    points: [
      'Automated return, replacement and repair orders end to end across seven services, from the website and admin panel to the order and cart services.',
      'Built fair auto-assignment of return requests to support agents, and refund status tracking from payment-gateway webhooks.',
      'Made shipment tracking links safe to share, with private details locked, and added WhatsApp confirmation for delivery reattempts.',
      'Wrote the engineering knowledge base from source code, and the cross-service blueprint the return work was reviewed against.',
    ],
  },
  {
    org: 'Exotel',
    role: 'Integration and Customization Engineer',
    when: 'Sep 2025 to May 2026',
    where: 'Gurugram',
    summary: 'Cloud communications platform: SMS, voice and OTP APIs for enterprise customers.',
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
    summary: 'Hiring and interview-preparation platform.',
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
