---
title: Skills
description: All 29 Vital skills by discipline, with the agent that owns each, what it produces and which tools it pre-approves.
---

A skill is one workflow. Most produce one deliverable. Skills are plain `SKILL.md` files in the
[Agent Skills](https://agentskills.io/specification) format, so they load in every
[supported host](/guides/hosts/).

You do not invoke most skills by name. Ask for the work and the matching skill runs. The three
[entry points](/reference/entry-points/) are the exception.

Each section links to a page with example requests and what the skills deliver.

## Orchestration

| Skill | What it does |
| --- | --- |
| `vital-playbook` | Runs a full engagement end to end, and explains how the agency works |
| `launch`, `status`, `readiness` | The [entry points](/reference/entry-points/) |

## Strategy

Usage and examples: [Strategy](/disciplines/strategy/).

| Skill | What it produces |
| --- | --- |
| `positioning` | Positioning statement, ICP, product-market-fit framing, the narrative |
| `competitive-teardown` | How rivals position, price and message, and the wedge to own |

## Go-to-market

Usage and examples: [Go-to-market](/disciplines/gtm/).

| Skill | What it produces |
| --- | --- |
| `gtm-plan` | Motion, ranked channels, pricing and packaging, funnel, 90-day actions |
| `pricing-strategy` | Value metric, model, tiers, willingness to pay, price points, a test plan |
| `launch-plan` | Launch timeline, asset checklist, channel plan, contingencies |

## Sales

Usage and examples: [Sales](/disciplines/sales/).

| Skill | What it produces |
| --- | --- |
| `sales-enablement` | Qualification and discovery, demo narrative, sales deck, battlecards, objection handling, pipeline stages |
| `abm-playbook` | Enterprise. Named-account target list, buying-committee maps, orchestrated plays |
| `rfp-response` | Enterprise. RFPs, security questionnaires, procurement enablement, a reusable answer bank |

## Partnerships

Usage and examples: [Partnerships](/disciplines/sales/#partnerships).

| Skill | What it produces |
| --- | --- |
| `partnerships` | Partner selection, economics, activation and pruning across integrations, marketplaces, resellers, agencies and SIs, and co-marketing |

## Brand

Usage and examples: [Brand](/disciplines/brand/).

| Skill | What it produces |
| --- | --- |
| `brand-messaging` | Value proposition, messaging hierarchy, voice, naming |

## Design

Usage and examples: [Design assets](/disciplines/design/) and [Site design](/disciplines/site-design/).

| Skill | What it produces |
| --- | --- |
| `design-brief` | Art direction and build-ready creative specifications for Adobe Express |
| `brand-identity` | The visual identity as one sourced record, a palette choice, a brand board |
| `page-briefs` | Each page's job, messages and final copy, plus a site map of shared sections |
| `wireframes` | Grey, annotated page structure, to settle order before visual design |
| `prototypes` | Branded HTML page variants, reviewed and iterated until you approve |

The last four are the [site-design track](/guides/engagement/#the-site-design-track).

## Marketing

Usage and examples: [Marketing](/disciplines/marketing/).

| Skill | What it produces |
| --- | --- |
| `content-engine` | Content strategy, calendar, campaigns, SEO, email, growth loops |

## Community

Usage and examples: [Community](/disciplines/marketing/#community-building).

| Skill | What it produces |
| --- | --- |
| `community-building` | Discord, Slack and open-source communities, DevRel, events, moderation, health metrics |
| `customer-marketing` | Case studies, testimonials, references, reviews, advocacy, expansion |

## PR and comms

Usage and examples: [PR and comms](/disciplines/press/).

| Skill | What it produces |
| --- | --- |
| `press-kit` | The angle, media list, press release, pitches, launch-platform copy, Show HN |
| `analyst-relations` | Enterprise. Gartner, Forrester and IDC briefings, narrative, ranked-report preparation |

## Analytics

Usage and examples: [Analytics](/disciplines/measurement/).

| Skill | What it produces |
| --- | --- |
| `measurement` | North star and metric tree, metric definitions, event tracking plan, tooling, attribution, experiment power, dashboard |

## Capital

Usage and examples: [Capital](/disciplines/capital/).

| Skill | What it produces |
| --- | --- |
| `incorporation` | Entity choice, Delaware C-corp through Stripe Atlas, founder equity and vesting, 83(b), cap table |
| `fundraising` | The raise-or-bootstrap decision, stage and amount, SAFEs, valuation and dilution, investor list, data room |
| `bootstrapping` | Default-alive, unit economics, customer-funded growth, non-dilutive funding |
| `pitch-deck` | The fundraising narrative and slide sequence |

These four are advisory. See
[What Vital runs and what it does not do](/project/boundaries/#capital-is-advisory).

## Pre-approved tools

In Claude Code, some skills pre-approve the tools they need, so their turns do not stop for a
permission prompt. A skill not listed here pre-approves nothing.

| Tools | Skills |
| --- | --- |
| WebSearch, WebFetch, Read, Write | `analyst-relations`, `bootstrapping`, `community-building`, `competitive-teardown`, `customer-marketing`, `fundraising`, `incorporation`, `measurement`, `partnerships`, `pitch-deck`, `press-kit`, `pricing-strategy`, `sales-enablement` |
| Read, Write | `design-brief`, `page-briefs`, `wireframes`, `prototypes` |
| Read, Write, WebFetch | `brand-identity`, which reads your site |
| Read, Glob, Grep, WebFetch, Write | `readiness` |
| Read, Glob, Grep | `status` |

## Where each skill saves its work

See the [path table](/guides/workspace/#paths).
