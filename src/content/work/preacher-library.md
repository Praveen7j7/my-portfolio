---
title: Preacher Library
order: 4
tagline: Scripture-checked preparation pages for every topic in a teaching curriculum, with stories, analogies and decks.
summary: A content pipeline and static site. Sources are extracted, every cited verse is verified, and a page goes live only after a full human review.
role: Engineer and editor. Extraction pipeline, verification tools, site build, decks and review workflow.
year: '2026'
context: ISKCON Youth Forum Delhi
stack: [Node.js, Python, Cloudflare Pages, Pages Functions, PDF and EPUB extraction, OCR]
links:
  - label: Open the library
    href: https://iyf-preacher-library.pages.dev
metrics:
  - value: '229'
    label: curriculum topics across 8 levels
  - value: '1,739'
    label: analogies indexed with who gave each and where
  - value: '874'
    label: stories indexed with their sources
  - value: '76'
    label: places on an interactive map
cover:
  light: ../../assets/shots/preacher-light.png
  dark: ../../assets/shots/preacher-dark.png
  alt: The Preacher Library home page with a story of the day, search, and sections for sessions, notes and stories.
  kind: desktop
architecture:
  - name: Sources
    detail: Books, lectures and letters extracted from PDF and EPUB, including OCR for fonts that do not decode.
  - name: Verification
    detail: Every cited verse is checked against a reference text and the result saved as evidence.
  - name: Review gate
    detail: Only pages on the cleared list are built for the live site; a cleared page ships its later edits.
  - name: Site
    detail: Static pages on Cloudflare Pages, with search, a places map, slide decks and print handouts.
---

## The problem

Teachers preparing a class had the topic list but not the material behind it. Finding the right verses, stories and analogies meant hours across many books, and quotes copied from slides were often wrong.

## What I built

One page per curriculum topic: the key verses, the stories and analogies that explain them, a timed lecture plan and a handout students can read if they missed the class. Around the topic pages sit chapter notes, a story index, an analogy index, an archive of lectures and letters, and a map of holy places.

## Decisions that mattered

**Verify, then trust.** A tool checks every cited verse against a reference text and saves what it found. Mechanical checks were not enough on their own: a full read of one "clean" page found ten faults they missed, so a page is cleared only after a person has read all of it.

**Nothing ships by accident.** The build includes only pages on the cleared list, and decks pass an automated check that every slide and note makes sense before they are published.

**Built to be read on a phone.** Notes are kept short (at most a quarter of the chapter they cover) and in plain sentences, with every Sanskrit term explained.
