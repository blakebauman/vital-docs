---
title: Measurement
description: Using the measurement skill for a north star, metric definitions, a tracking plan, attribution and experiments, with example requests.
---

The `analytics` agent owns `measurement`. Run it before launch. The tracking plan has to be
implemented by your engineers before the traffic arrives.

It does not choose the metrics again. The funnel comes from `gtm-plan`, the launch goal from
`launch-plan`, and so on. It defines each number precisely, says how it is captured, and says how
far to trust it.

## `measurement`

```text
ok so we launch Loamly in about 6 weeks and i have no idea what we're supposed to be measuring. it's $24/month self-serve, freelance bookkeepers use it to chase late invoices for their clients. 14 day free trial, no credit card. right now we have literally nothing: a Stripe account and a Google Analytics tag an old contractor put on the marketing site in 2023 that i'm not sure still fires. it's me and one engineer, we have maybe a day of his time for this before launch.
```

It also settles arguments about whether something worked:

```text
In Q1 we spent $80k on a launch push. Since then Q2 pipeline is up 38%. Our CRO says the launch drove it. Our CEO says we'd have gotten those deals anyway and wants to cut the budget. Salesforce says 61% of new opps have lead source 'Direct/None'. Who's right?
```

## What you get

| Part | Contents |
| --- | --- |
| Metric tree | One north-star metric, the two to four inputs that move it, and the guardrails that must not degrade |
| Metric definitions | For each metric: the exact definition, source events, window, and owner |
| Tracking plan | A naming convention, an event table, and how anonymous, user and account identity are joined |
| Tooling | A stack sized to your stage, with the layers you can skip for now and cited prices |
| Attribution | One model chosen, with its bias stated |
| Experiments | Whether a proposed test can resolve at your traffic, and what to do if it cannot |
| Dashboard | One screen. Each number has the decision it drives |
| Review cadence | What is looked at weekly and monthly, and the thresholds that demand action |
| Privacy and consent | Consent, retention, residency, and the under-counting a consent gate causes |

Saved to `.vital/measurement.md`. The tracking plan comes as a spreadsheet when the host has the
`xlsx` skill, and as a Markdown table otherwise.

## A metric definition

Definitions are written so two people compute the same number:

| Field | Example |
| --- | --- |
| Name | Activated account |
| Exact definition | Account with ≥1 project created **and** ≥3 members invited within 14 days of signup |
| Source | `project_created`, `member_invited` events |
| Window | Rolling 14 days, per account, weekly cohort |
| Owner | Who is accountable for the number |

Events are named `object_action` in snake case: `checkout_completed`, not `Completed Checkout`.

## Good to know

- **Vanity metrics are named.** Impressions, raw signups, GitHub stars and follower counts are not
  made the north star, even when a board likes them.
- **Attribution is directional.** A launch is not declared a success or a failure on one model's
  reading. A "How did you hear about us?" field at signup is recommended alongside.
- **Underpowered tests are called out.** If a test needs eleven months of traffic to resolve, you
  are told, and offered a qualitative approach.
- **The honest minimum** for a pre-launch startup is the tracking plan, one product analytics
  tool and one dashboard.
- **No personal data in event properties,** and no free-text fields that will contain it.
- For web analytics it defaults to Cloudflare Web Analytics, which does not replace product
  analytics.

:::note
The privacy section is not legal advice. Have the tracking plan and consent design reviewed by
qualified counsel or a privacy professional before launch.
:::
