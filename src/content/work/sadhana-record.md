---
title: Sadhana Record
order: 1
tagline: The system of record for a youth organisation, built to run on low-end phones and a free cloud plan.
summary: A role-based PWA and API that replaced Excel cards and Apps Script. Members log each day, coordinators run their batches, and the head manages IDs, trainings and promotions.
role: Sole engineer. Design, data model, API, frontend, testing, releases and the Android package.
year: '2026'
context: ISKCON Youth Forum Delhi
stack: [Cloudflare Workers, D1 (SQLite), Svelte 5, PWA, Web Push, Workbox, Vitest, Playwright, Android TWA]
links:
  - label: Open the app
    href: https://sadhana-record.iyfdelhi-sadhana.workers.dev
  - label: Source snapshot
    href: https://github.com/Praveen7j7/sadhanaRecord
metrics:
  - value: '1,809'
    label: browser checks across every role and 11 screen widths
  - value: '77'
    label: database migrations shipped to the live D1 database
  - value: '60 KB'
    label: startup JavaScript budget, enforced on every build
  - value: '18x'
    label: fewer rows read per app open after a query-plan fix
cover:
  light: ../../assets/shots/sadhana-day-light.png
  dark: ../../assets/shots/sadhana-day-dark.png
  alt: Sadhana Record daily form on a phone, with a week strip, section chips and a live day score.
  kind: phone
gallery:
  - src: ../../assets/shots/sadhana-batch.png
    alt: Coordinator batch status with submitted, filling, not started and missed counts for the week.
  - src: ../../assets/shots/sadhana-overview.png
    alt: Admin overview of all batches for the week, with progress per batch.
architecture:
  - name: Svelte 5 PWA
    detail: Served as Worker static assets. Offline shell, lazy screens per role, tiered visuals for low-end phones.
  - name: Worker API
    detail: One action endpoint with role and ownership gates on every write. Scopes derived per call from one login.
  - name: D1 database
    detail: The system of record. Batched reads, keyed writes, query plans audited against the free-plan budget.
  - name: Scheduled jobs
    detail: Monday deadline auto-submit, 9 PM Web Push in shards, nightly checks and an optional Google Sheets mirror.
---

## The problem

The organisation tracked the weekly spiritual practice of its members on Excel cards and Google Sheets. Coordinators chased submissions by hand, the same card was scored differently in different sheets, and the forms were slow on the budget Android phones most members carry.

## What I built

A single app that is now the organisation's system of record. One person has one login and many scopes: member, group leader, facilitator, trainee, coordinator and head. The server derives those scopes on every call, so a screen never decides what a person may see.

- **Members** fill each day in under a minute and see their score update live. A shared scoring module runs on both the server and the phone, so the number on screen always matches the stored one.
- **Coordinators** approve sign-ups, follow their batch week by week, nudge people who have not started and reset passwords without any SMS or email channel.
- **Trainings** run alongside a member's own batch. Enrolment grants temporary facilitation that is taken back when the training ends.
- **The head** issues the organisation's IDs, resolves duplicate people with both histories side by side, and sees scoreboards and promotion readiness.

## Decisions that mattered

**The free plan is a design constraint.** The target was 2,000 to 5,000 members on Cloudflare's free tier: 10 ms of CPU per request and 100,000 database writes a day. Reads are batched into single round trips, every write is keyed, and each new query has its plan checked. One fix to the app's opening call cut it from 2,111 rows read to 116.

**Low-end phones come first.** Startup JavaScript has a 60 KB budget that fails the build when exceeded. There are no web fonts and no animation libraries, and visuals step down on phones that report low memory or data saving.

**Privacy without friction.** There is no OTP and no ID number anywhere. A password reset is approved by the member's coordinator; the server generates a temporary password that is shown once and must be changed at the next login. The reset screen answers the same way whether or not a number is registered, so it cannot be used to find out who is a member.

**A migration with no downtime.** The first version ran on Google Apps Script. I moved the backend to Workers and D1 in October 2026, kept the old sheet chain readable during the switch, and retired it once the numbers matched.

**Android without a second codebase.** The PWA ships to Google Play as a Trusted Web Activity, with Digital Asset Links, a native splash hand-off, edge-to-edge support and a WebView fallback for phones without a capable browser.

## How it is tested

- 1,809 end-to-end browser checks, plus 219 component checks, cover every screen and role at 11 widths against an in-app mock that mirrors the server.
- 30 server test suites assert the access rules, ownership guards and scoring.
- A load test on a separate Worker and database seeded 2,000 members and measured the Sunday submission wave and the Monday deadline. A single database answered 35 to 38 calls a second against an expected peak of about 12.
- Every release goes through a gate that runs the checks, compares the build with the live version and proves an open page moves to the new one.
