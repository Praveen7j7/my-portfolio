---
title: The Backend Engineering Handbook
order: 2
tagline: 98 parts on how backend systems really work, from a first line of code to principal engineer.
summary: A free, open handbook in nine volumes with diagrams, real code and production stories, built by a custom static site generator.
role: Author and engineer. Writing, diagrams, the build pipeline and the reading experience.
year: '2026'
context: Open source
stack: [Node.js, Markdown, Static site generator, SVG diagrams, GitHub Pages]
links:
  - label: Read the handbook
    href: https://praveen7j7.github.io/developerMaterial/
  - label: Repository
    href: https://github.com/Praveen7j7/developerMaterial
metrics:
  - value: '98'
    label: parts across nine volumes
  - value: '225 h'
    label: of reading, from foundations to architecture
  - value: '128'
    label: screenshots checked on every build
  - value: '280 to 2560 px'
    label: layouts tested, from foldables to ultrawide
cover:
  light: ../../assets/shots/handbook-light.png
  dark: ../../assets/shots/handbook-dark.png
  alt: The Backend Engineering Handbook home page, with each volume drawn as a book spine sized by reading time.
  kind: desktop
architecture:
  - name: Chapters
    detail: Plain Markdown, one file per part, with fenced code and diagram sources.
  - name: Build
    detail: A Node pipeline renders chapters, links every cross-reference and writes a search index.
  - name: Checks
    detail: Reference audits, a 128-shot visual matrix and broken-link checks before publishing.
  - name: Site
    detail: Static HTML on GitHub Pages. Theme and sidebar state are the only things stored.
---

## Why I wrote it

Most backend material is either a beginner tutorial or an expert reference. The handbook fills the gap between them: it explains how things work underneath (the event loop, indexes, transactions, queues, consensus) in plain language, then shows the production failures those mechanics cause.

## What is inside

Nine volumes: From Scratch, Foundations, Architecture and APIs, Data, Distributed Systems, Production Engineering, Mastery, Frontend and Full Stack, and Principal and Architect. A system design track runs through it, with 39 "try it first" cards that ask the reader to design before reading the model answer.

## Engineering the reading experience

**Read in one flow.** Every reference such as "Part 22" or "section 31.4" becomes a link with a preview card, so readers do not lose their place. Where a sentence depends on a later idea, a short in-place summary keeps the later part optional.

**Careful automation.** The cross-reference linker is deliberately conservative, so "TLS 1.3" and "0.5 ms" stay plain text. A renumbering tool once turned version numbers into part numbers; since then, every renumber is followed by a full audit of bare references.

**Works everywhere.** Layouts are checked from 280 px foldables to 2560 px ultrawide screens. Nothing is cut off with an ellipsis, and the sidebar and right rail have clear hide and show controls at every size.

**No tracking.** Several people often share one browser, so there are no read marks or progress rings. Only the theme and the sidebar state are stored.
