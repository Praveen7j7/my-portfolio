---
title: WhatsApp notifications, straight to Meta
order: 2
tagline: About 74,000 order updates a week went through an outside vendor chain. I audited it and built direct sending to Meta inside our own notification service. Built and tested; rollout is pending.
summary: Every order, delivery and return update on WhatsApp went from our services through an outside vendor chain to Meta, with no delivery status, no retries and the event-to-template mapping held only by the vendor. The new sender calls Meta's WhatsApp Cloud API from the notification service. It sits behind the existing event bus and queue, so no service that produces events had to change.
role: Full Stack Intern. Audit of the old setup, the design, the Meta account and template work, and the code in the notification service and the admin panel.
year: '2026'
context: Dentalkart
stack: [NestJS, TypeScript, AWS EventBridge, SQS, Lambda, Meta WhatsApp Cloud API, MySQL, Webhooks]
links: []
metrics:
  - value: '74K'
    label: WhatsApp messages a week on the path it is built to replace
  - value: '2 → 0'
    label: vendors between our service and Meta, once rolled out
  - value: '95'
    label: templates recovered from the vendor and recreated on our Meta account
  - value: '6'
    label: retry steps within 12 hours, only for errors that can succeed later
flowTitle: One order update, from the event to the customer's phone.
flow:
  - system: Order, return, tracking
    step: A service posts an event, such as "shipped" or "out for delivery". Nothing changed here.
  - system: EventBridge and SQS
    step: The event bus routes it to a queue with a dead-letter queue, read by the notify Lambda.
  - system: Notification service
    step: Looks up the event's template row and picks the route. Meta, or the old path for events not moved yet.
  - system: WhatsApp module
    step: Fills the template's variables from the event data and sends it. Meta's message id is stored.
  - system: Meta Cloud API
    step: Delivers from Dentalkart's own WhatsApp account. No reseller in between.
  - system: Retry and status
    step: Errors that can pass later are retried on a schedule. Delivery statuses come back on a signed webhook.
architecture:
  - name: Producers
    detail: Order, return, order-tracking, customer and catalog services. Unchanged, they still post the same events.
  - name: AWS event path
    detail: API Gateway into EventBridge, a rule into SQS with a dead-letter queue, and the notify Lambda that calls the notification service.
  - name: Notification service
    detail: NestJS on MySQL. A new WhatsApp module routes each event, sends to Meta, retries and records the result in the existing tables.
  - name: Meta
    detail: WhatsApp Cloud API, templates owned in WhatsApp Manager, a system-user token kept in configuration, and a signed status webhook.
---

## The problem

Dentalkart sends a WhatsApp message for almost every step of an order: confirmed, shipped, out for delivery, delivered, failed delivery, return approved, refund processed. In one week of December 2026 that was **73,873 messages attempted**, about 10,000 a day.

Each one took this path: a producer service, API Gateway, EventBridge, an SQS queue, the notify Lambda, our notification service, then **an outside vendor chain, then Meta**. The vendor held the only copy of which template each event used.

That chain had real costs:

- **No delivery status.** No message id came back, so nobody at Dentalkart could see whether a message was delivered or read.
- **No retries and no duplicate protection** in our notification service. Failures were visible only inside the vendor's dashboard.
- **A second path.** Some messages skipped the notification service entirely, so they never appeared in the admin panel.
- **A single point of failure outside our control.** If the vendor stopped, order updates stopped, and nothing in our systems would show it.

## What I did

- **Audited the old setup before replacing it.** The vendor's flows and templates, every caller in five services and two Lambdas, and the WhatsApp accounts under the business. Every finding is marked verified or inferred.
- **Recovered what only the vendor knew.** The full mapping of 97 events to 95 templates, with the order of each template's variables and its button values.
- **Set up sending from an account Dentalkart fully controls.** All 95 templates were recreated on Dentalkart's own Meta account, 85 were approved within days, and a first message was delivered on 11 December.
- **Built the sender inside the notification service.** A Meta Cloud API client, a route per template row (old path, dry run or Meta), Meta's message id saved on every notification, and a webhook for delivery and read statuses whose signature is checked with HMAC-SHA256 and a constant-time compare.
- **Retries that respect the message.** Failures are sorted by Meta's error codes. Timeouts, rate limits and Meta being unavailable are retried after 1, 5, 15, 60, 180 and 360 minutes. A wrong number or a paused template stops at once. Each event has its own retry window, 12 hours by default, so a time-bound update is not sent after it stops being true.
- **Safe with more than one server.** A due retry is claimed with an atomic update before it is sent, so two instances never send the same message.
- **Template mapping in the admin panel.** The Events section maps each event to its Meta template name, language and the ordered payload keys that fill it. Saving a WhatsApp template sets that event to Meta.
- **Clearer customer messages.** For the "where is my order" project I put all 27 customer messages in one ticket (25 WhatsApp templates and 2 chatbot flows), backed by 575 support chats and 444 orders, so the copy could be approved once.
- **Tests.** 76 unit tests cover the client, payload building, error sorting, retries, the webhook and the routing switch.

## Decisions that mattered

**Replace one hop, not the pipeline.** Producers, the event bus and the queue stay as they are. Only the last call changes, so the order, return and tracking services needed no release at all.

**A module, not a new service.** The first plan was a separate service with its own admin panel. I built a module inside the notification service instead and added columns to its existing tables, with one migration. There is one intake for every notification, and the admin Notification tab shows WhatsApp messages next to email and SMS without new screens.

**Move one event at a time.** Each event is routed by its own template row. An event that is not set up yet keeps the old path until every event has moved, and one event never goes to both providers, so a customer never gets the same message twice.

**Meta is the only place a template is defined.** Templates are written and approved in Meta's WhatsApp Manager. The service stores only the template name, its language and the order of its variables, so there is no local copy to drift out of date.

**Retry only what can succeed.** Retrying a rejected template or a wrong number only burns money and quality rating. The error code decides, and the decision is a pure function with its own tests.

**Write down what is verified.** Each claim in the audit is labelled verified, inferred or unverified, with the file and line or the screen it came from, so decisions could be made on facts rather than guesses.

## Status

Built and tested. The rollout is waiting for a business go-ahead; until then, messages keep using the old path.
