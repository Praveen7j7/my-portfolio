---
title: Logistics and support console
order: 3
tagline: One screen that shows where a shipment lost time, what the customer was told, and lets the agent call them.
summary: Admin tools for the operations and support teams of a live e‑commerce platform. A shipment journey from order to delivery, a location check on failed deliveries, the customer's conversations beside the case, and calling built into returns and refunds.
role: Software engineer. Admin screens, NestJS service changes, gateway routes, database migrations and logging.
year: '2026'
context: Dentalkart
stack: [React, NestJS, TypeScript, MySQL, KrakenD, Zoho Voice, Webhooks, WhatsApp, GitLab CI]
links: []
metrics:
  - value: '1'
    label: timeline per shipment, from order placed to delivered
  - value: '1 km'
    label: line that marks a failed delivery attempt as near or far from the address
  - value: '30 min'
    label: reconcile cycle that catches calls a webhook missed
  - value: '3'
    label: indexes added online, with no table lock, to fix a page that never loaded
mock: console
flowTitle: One shipment, from the order to the agent's call.
flow:
  - system: Order
    step: The order is placed and the clock starts on the case.
  - system: Warehouse
    step: Pick, pack and handover steps join the same timeline.
  - system: Carrier
    step: Courier scans arrive and the current step is shown live.
  - system: Notifications
    step: Each message sent to the customer appears on the step that caused it.
  - system: Failed attempt
    step: The courier's scan is compared with the address pin, near or far at 1 km.
  - system: Agent
    step: One press calls the customer, and the recording attaches to the case.
architecture:
  - name: Admin panel
    detail: React screens for logistics cases, returns and reimbursements. Journey timeline, distance card, conversations tab and call button.
  - name: Admin gateway
    detail: KrakenD routes with a permission per action. The gateway passes the signed-in agent's identity to the services.
  - name: NestJS services
    detail: Return, order-tracking and notification services on MySQL. Call logs, dial presses and notification metrics.
  - name: External systems
    detail: Carrier scans, warehouse events, Zoho Voice webhooks, the help desk, WhatsApp and email.
---

## The problem

When a delivery went wrong, the operations team had to piece the story together from several places: the order screen, the warehouse system, the courier's tracking page, the help desk and a separate calling tool. Nobody could see in one view where a shipment lost time or what the customer had already been told.

## What I built

- **A shipment journey.** One horizontal timeline per shipment, stitched from the order time, warehouse steps, courier scans and the messages sent to the customer. The current step is shown live, and a total-time card stops counting at the first final scan.
- **A location check on failed deliveries.** When a courier reports a failed attempt, the case shows the straight-line distance between the courier's scan and the delivery address, marked near or far at 1 km, with a map link.
- **Conversations beside the case.** The customer's help desk tickets, WhatsApp messages and emails appear on the shipment, newest first, so an agent reads the history before replying.
- **Calling from the case.** Agents call customers from return and refund screens. The press is logged, the finished call arrives by webhook, and the recording is attached to the right case.
- **Clear reasons to customers.** Failed-delivery emails use a template for each reason, with a tracking link, and customers get a WhatsApp confirmation when a reattempt is booked.
- **Search that matches what agents type.** Shipment number and order number became separate search fields, so codes with letters in them are found.
- **Settings and reports for the team.** Staff choose which tracking updates go out by email, SMS and WhatsApp, and a sales against returns report sits in the admin panel.

## Decisions that mattered

**Use what the page already loads.** The distance card adds no new API calls. It reads the latest failed scan and the address the page already has, and says plainly when coordinates are missing rather than showing a wrong number.

**Two ways for a call to arrive.** Webhooks get lost. Finished calls come in by webhook, and a 30-minute reconcile picks up any that were missed. Each call is matched to the agent's logged press, and the provider's call id is unique in the database, so a call cannot be saved twice.

**Add, never rewrite.** Moving to a new call provider was an additive migration. Old call history stayed readable, and the previous provider's code was removed only after the new path was live.

**Recordings need a login.** Call recordings stream through the service, not from a public link, and only for a signed-in agent whose identity the gateway has checked.

**Fix the query, not the timeout.** The notification metrics page never finished loading and the admin list took about 14 seconds, because both read the whole table. Each became one grouped query, the row count is capped at 10,000, and three indexes were added online with no table lock.

**Logs you can search.** Each request writes one structured line with its route, status and duration. Personal details such as phone numbers, emails and free text are masked before they are written, and noisy events can be switched off without a deploy.
