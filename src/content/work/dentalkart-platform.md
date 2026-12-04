---
title: Return, replace and repair automation
order: 2
tagline: One customer journey delivered across seven services of a live e‑commerce platform, from the website to the order database.
summary: Customers who return an item for replacement or repair now get their new or repaired item shipped automatically. The system creates the order, keeps it out of the customer's order list and shows it on the return page instead.
role: Software engineer. Design review, backend changes in five services, gateway routes, website and admin screens.
year: '2026'
context: Dentalkart
stack: [NestJS, TypeScript, MySQL, KrakenD, Next.js, React, Razorpay webhooks, GitLab CI]
links: []
metrics:
  - value: '7'
    label: services changed in step for one feature
  - value: '5 min'
    label: cycle that assigns new return requests fairly to agents
  - value: 'Live'
    label: refund status, driven by payment-gateway webhooks
  - value: '0'
    label: private details visible on a shared tracking link
flow:
  - system: Website
    step: The customer asks for a replacement or repair on the return page.
  - system: Admin panel
    step: An agent, assigned automatically, approves the request.
  - system: Return service
    step: Creates a system replacement or repair re-ship order linked to the return.
  - system: Cart service
    step: Builds a hidden cart for it, so pricing and stock rules still apply.
  - system: Order service
    step: Places the re-ship order and hands it to fulfilment.
  - system: Order tracking
    step: Hides it from the customer's order list and shows it on the return page.
architecture:
  - name: Website and admin
    detail: Next.js storefront and React admin panel. Return page, redispatch screen and refund filters.
  - name: KrakenD gateways
    detail: Customer and admin gateways. New routes and permissions for returns and order tracking.
  - name: NestJS services
    detail: Return, order, cart, order-tracking and notification services, each with its own MySQL schema.
  - name: External systems
    detail: Payment-gateway refund webhooks, WhatsApp messages and transactional email.
---

## The problem

When a customer returned an item for a replacement or a repair, the new shipment was created by hand. Staff placed a fresh order, and that order then appeared in the customer's order list as if they had bought something new. Refund status had to be checked on the payment gateway's dashboard.

## What I built

- **System-created re-ship orders.** Approving a replacement or repair now creates the outgoing order automatically, linked to the return. A hidden cart keeps tax, pricing and stock rules identical to a normal purchase.
- **The right place for every order.** Re-ship orders are filtered out of the customer's order lists and shown on the return tracking page, and the admin redispatch screen shows each system order id once.
- **Fair assignment.** New return requests are shared out among available agents on a five-minute schedule, so no request waits for someone to pick it up.
- **Refunds that start at once, and that you can see.** A refund is sent to the payment gateway as soon as an agent approves it, for prepaid and cash-on-delivery orders. Its status then comes from the gateway's webhook, and the admin reimbursement screen can filter by it and show the gateway's refund id.
- **One refund per return.** The same return cannot be refunded twice, and a customer cannot raise a second request for an item that has already been refunded.
- **Safe tracking links.** A shared tracking link opens the shipment with addresses, phone numbers and product images locked unless the owner is signed in.
- **Smaller fixes that customers feel.** WhatsApp confirmation when a delivery reattempt is requested, a redesigned order-cancelled email, a returnable-quantity fix for kit orders, and back buttons that retrace the visitor's path.

## Decisions that mattered

**Design review before code.** Before changing anything I wrote a cross-service design: every service read at its production commit, every claim labelled verified, partly verified, unverified or proposed, and the open decisions listed for review. Implementation started only after those decisions were agreed.

**Additive and switchable.** Every change is new code or a guarded addition. Each automation has its own switch, and switching it off returns that step to the manual process exactly as it was, so the rollout carried no risk to existing returns, refunds or checkout.

**Safe when things race.** Order creation claims each return atomically, so two servers cannot create the same order twice. If staff already created an order by hand, the manual one wins. Failures retry and stop after the fifth attempt, and the timing follows the business rule: low-value replacements ship once the courier has the item, higher-value ones wait for inspection.

**Reuse the paths that already work.** Re-ship orders go through the real cart and order services rather than a shortcut insert. That keeps tax, stock and fulfilment behaviour identical to a normal purchase, and it means existing reports keep working.

**Retry only what can succeed.** The website retries temporary failures (timeouts and rate limits) and stops on permanent ones, so a missing shipment does not loop forever.

**Builds that do not depend on third parties.** The storefront's fonts are self-hosted, with a script to refresh them, so a build never fails because an external font service is slow.
