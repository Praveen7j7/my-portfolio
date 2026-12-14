---
title: Secrets at the gateway, logs that explain failures
order: 4
tagline: Service keys moved from browser code into the API gateway, a public endpoint closed to customer data, and logs rebuilt so a failed refund can be traced from the logs.
summary: Security and reliability work across the admin panel, two KrakenD gateways and the return, order-tracking, customer and notification services of a live e‑commerce platform. Also covers production incidents traced to root cause from CloudWatch, and a catalog-wide data backfill.
role: Software engineer. Gateway rules and routes, service changes, frontend migration, logging, incident investigation and reports.
year: '2026'
context: Dentalkart
stack: [KrakenD, NestJS, TypeScript, React, AWS ECS, CloudWatch, SSM, Winston]
links: []
metrics:
  - value: '16+'
    label: service keys removed from the admin panel's browser code
  - value: '226'
    label: named log events, each traceable by order, return, refund or AWB
  - value: '1 → 90'
    label: days of log retention on the return service
  - value: '14,678'
    label: products backfilled with warranty months in 51 minutes, 0 failed
architecture:
  - name: Browser
    detail: The admin panel and storefront send only the signed-in user's token. No service keys.
  - name: KrakenD gateways
    detail: Check the login and the permission for each route, then add the right service key from an environment variable.
  - name: Services
    detail: Return, order-tracking, customer and notification services in NestJS. Keys stay server-side, and every log line is one JSON object.
  - name: AWS
    detail: Key values in SSM, read by the ECS task. CloudWatch log groups with longer retention, and alerts on refund failures.
---

## The problem

- **Keys in the browser.** The admin panel carried service `x-api-key` values in its JavaScript bundle: a token map for ten services, five more constants, a per-gateway map, headers written inline in single screens, and a GraphQL key. Production and staging values sat side by side, and anyone who opened the developer tools could read them. Some calls skipped the gateway and went straight to service hosts.
- **Customer details on a public endpoint.** A shipments endpoint that needed no login returned the customer's name, phone, email and full address to anyone who had an order id.
- **Logs that disappeared.** In October about 48 refund rows were missing or stuck and had to be created by hand. Nobody could find the cause, because the return service kept its logs for one day and the refund job failed silently in the background.

## What I built

- **Keys added at the gateway, by rule.** A rule file maps each gateway endpoint prefix, optionally limited to some methods, to the name of the environment variable that holds that service's key. The longest prefix wins, and a rule that names the method beats one that does not. A rule applies only to a route that already checks the login, so an open route can never receive a key. Values come from SSM through the ECS task, and the repositories hold only variable names.
- **Every admin call through the gateway.** The admin panel now sends only its login token. Logistics pages moved to admin routes with a permission per page and one permission per action (reattempt delivery, reattempt pickup, start a return to origin, cancel pickup, mark delivered, escalate to the courier). A refused request shows one clear message instead of a broken screen.
- **The leak closed.** The public shipments endpoints no longer return any customer field. Order, item and tracking data are unchanged, and unit tests check the stripping. The support chatbot got its own key-only routes, so it no longer needed the public ones.
- **The storefront next.** A check of 747 storefront requests found four services whose keys were sent from the browser. I prepared the same gateway change for ten storefront routes.
- **Structured logs.** Every log line in the return service is now one JSON object. Each HTTP or GraphQL request writes one completion event, including requests refused by a guard. Failed outbound calls and failed payment-gateway calls get their own events. About 226 named events cover refunds, returns, returns to origin, payouts and scheduled jobs, and about 250 old console statements were removed or converted. No personal data is logged, and no business behaviour changed.
- **Retention and alerts.** Return-service logs are kept for 90 days instead of 1, the order-tracking services for 30, and refund failures raise an alert instead of failing silently.
- **Warranty data for the whole catalog.** Products held their warranty only as free text. I sorted them into warranty months and wrote the values through the admin API with a script that checked every write: 14,678 products in about 51 minutes, all verified, none failed. This feeds the rule that allows warranty returns only for products that have a warranty.

## Incidents traced to the root cause

- **Return photos failed with "500 EOF".** Every upload had failed since the previous afternoon. CloudWatch showed S3 rejecting the service's credentials from the moment a new container started, after the keys moved into Secrets Manager. The upload handler swallowed the S3 error and answered 201 with an empty body, which the gateway could not parse, so the error looked like a gateway fault. The configuration was corrected the next day, and the write-up asks for a clear upload error and an alert.
- **"No notifications" for 17 shipments.** I followed all 201 notifications handed over for those shipments: 177 were accepted by a provider and each of the other 24 had a cause. 19 were emails to placeholder addresses, blocked on purpose. 4 were failed-delivery emails rejected because an optional field was blank, a real bug. One of my early findings came from a query mistake, and I withdrew it in the final report.
- **A refund paid but shown as pending.** The payment gateway's "refund processed" webhook arrived before the service had saved the refund id, so the webhook found no row to update. The fix lets the refund sync job pick up such rows and record the bank reference.

## Decisions that mattered

**The gateway is the only place that holds a key.** Browsers get tokens, services get keys, and the repositories get only the names of variables. Changing a key is a deploy setting, not a code change.

**Default deny.** A key is added only to a route that already requires login, so a mistake in the rules cannot hand a key to an anonymous caller.

**Write down the deploy order.** The gateway needs its new environment variable before the release, or every admin customer page returns 401. Each ticket lists the order, so the release did not depend on one person remembering it.

**Logs before alerts.** Without traceable events, an alert says only that something failed. Named events with the order, return and refund ids turn an alert into a search.

**Evidence over memory.** Each investigation compares the CloudWatch logs with the merge and deploy history before naming a cause, and says what is still unproven.
