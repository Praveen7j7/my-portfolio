---
title: 6S Planner
order: 5
tagline: A planner for organisation leaders that turns a crowded spreadsheet into a fast, offline-ready web app.
summary: Habits, meetings and one-to-ones with a scheduling engine, reports, WhatsApp and calendar links, on Cloudflare Pages and D1.
role: Sole engineer. Scheduling engine, schema, API, PWA, reports and audits.
year: '2026'
context: ISKCON Youth Forum Delhi
stack: [Cloudflare Pages Functions, D1 (SQLite), PWA, ICS feeds, Node test runner, Playwright]
links:
  - label: Open the app
    href: https://iyf-mentors.pages.dev
metrics:
  - value: '22'
    label: schema migrations shipped
  - value: '0'
    label: paid APIs; WhatsApp and calendar work through links and an ICS feed
  - value: 'rev'
    label: optimistic concurrency on every editable row
  - value: '3 a day'
    label: one-to-one proposals, capped so the plan stays realistic
architecture:
  - name: Scheduling engine
    detail: Pure functions for windows, habits on chosen days, monthly patterns, skips, pauses and the backlog.
  - name: API
    detail: Pages Functions with sessions, admin approval, password reset and per-user isolation tests.
  - name: D1
    detail: Sparse storage keeps only touched days and occurrences. Indexes support incremental sync.
  - name: PWA
    detail: Today, week, plan and reports screens, offline-ready, with day and period reports exported to PDF.
---

## The problem

A leader planned the week in a large Google Sheet: habits, department meetings, one-to-ones with dozens of people. The sheet only understood weeks, not days, and it was slow and hard to use on a phone.

## What I built

A web app that reads the sheet once and then replaces it. The scheduling engine understands day-level precision: skip one day, change one day's time, pick the days a habit runs, follow a monthly pattern, or pause and resume an activity. Anything not marked on its day moves to a backlog.

## Decisions that mattered

**Pure engine, thin API.** The scheduling rules are pure functions with their own tests, and a comparison tool checked the engine's Today and week view against the live sheet before the switch.

**No paid messaging.** Meetings open WhatsApp with a ready-written message through click-to-chat links, and calendars subscribe to an ICS feed. Nothing depends on a paid API.

**Realistic planning.** The app proposes one-to-ones for people who are due, at most three a day and 90 minutes each, so the plan is one the leader can actually keep.

**Every addition audited.** Each new field or screen passes a UI audit, a contrast audit and phone screenshots before release. A privacy review added schedule history, undo and stronger password rules.
