---
title: Dentalkart Engineering KB
order: 3
tagline: How a microservice backend works, written from its source code with file and line evidence for every claim.
summary: A knowledge base covering every service, gateway and app, with generated reference pages, ER diagrams and a findings register, published from GitLab CI.
role: Author and toolsmith. Code reading, generators, build pipeline and CI.
year: '2026'
context: Dentalkart
stack: [TypeScript compiler API, NestJS, KrakenD, Mermaid, Node.js, GitLab CI, GitLab Pages]
links:
  - label: Read the KB
    href: https://praveenjha.gitlab.io/dentalkartkb/
  - label: Repository
    href: https://gitlab.com/praveenjha/dentalkartkb
metrics:
  - value: 'file:line'
    label: evidence behind every important claim
  - value: '3'
    label: confidence labels, so nothing overstates certainty
  - value: '1 file'
    label: self-contained site that also works offline
  - value: 'CI'
    label: secret scan and preview build on every merge request
cover:
  light: ../../assets/shots/dkkb-light.png
  dark: ../../assets/shots/dkkb-dark.png
  alt: The Dentalkart KB start page, listing services in reading order with chapter status and stack.
  kind: desktop
architecture:
  - name: Service snapshots
    detail: Each service exported at a named commit, without touching anyone's working tree.
  - name: Extractors
    detail: The TypeScript compiler API reads NestJS entities, endpoints and DTOs into JSON; a second tool reads KrakenD routes.
  - name: Generators
    detail: Reference pages, ER diagrams in Chen and table views, and the cross-service map are generated, never hand-edited.
  - name: Build and CI
    detail: Mermaid is pre-rendered to inline SVG and the site is one HTML file. CI scans for secrets and builds a preview per merge request.
---

## The problem

How the website, two API gateways and a dozen NestJS services fit together was spread across many repositories. A new engineer had to read several codebases before changing one flow safely.

## What I built

A knowledge base that reads like a book: the customer's journey first, then the staff side, then the supporting services. Every service has hand-written chapters and generated reference pages for its tables, endpoints, request and response shapes, and gateway routes.

## Decisions that mattered

**Evidence over confidence.** Every important claim cites a file and line at a named commit and carries one of three labels: seen in code, inferred, or unknown. Each service page shows exactly what was checked, and a findings register collects the problems found along the way.

**Generate what can drift.** Tables, endpoints, DTOs and gateway routes come from extractors built on the TypeScript compiler API, so the reference pages can be refreshed after code changes instead of rotting.

**Easy to contribute, hard to leak.** Anyone can propose an edit through a merge request. The pipeline fails if a page contains anything that looks like a key or token, and builds a preview of the site for review.

**Readable anywhere.** The whole site is one self-contained HTML file with pre-rendered diagrams, so it works offline and can be saved from the browser.
