---
title: Agents
description: The 13 Vital agents, what each is responsible for, the skills it owns and when the lead brings it in.
---

Vital has one lead and 12 specialists. Agents load in Claude Code and Cowork; other hosts get the
skills only. See [Host support](/guides/hosts/).

Each specialist starts with the skills it owns already loaded. Every agent runs at your session's
model.

| Agent | Role | Skills it owns |
| --- | --- | --- |
| `vital-lead` | The lead orchestrator. Scopes the launch, sequences the specialists and synthesizes their work into one launch plan. | `vital-playbook` |
| `strategy` | Positioning, ICP, market and competitive analysis, product-market-fit framing, the core narrative. | `positioning`, `competitive-teardown` |
| `gtm` | Go-to-market motion, channels, pricing and packaging, funnel, launch sequencing. | `gtm-plan`, `launch-plan`, `pricing-strategy` |
| `sales` | Qualification and discovery, demo narrative, sales deck and battlecards, objection handling, pipeline stages, named-account programs, RFPs and security questionnaires. | `sales-enablement`, `abm-playbook`, `rfp-response` |
| `partnerships` | Integrations, marketplaces, resellers, agencies and SIs, co-marketing, OEM, referral and affiliate programs. Starts with whether to partner at all. | `partnerships` |
| `brand` | Naming, messaging architecture, voice and tone. | `brand-messaging` |
| `design` | Art direction and launch creative for Adobe Express and the Adobe suite, and site design from identity to approved prototype. | `design-brief`, `brand-identity`, `page-briefs`, `wireframes`, `prototypes` |
| `marketing` | Content strategy and calendars, campaigns, SEO, email, social, growth loops. | `content-engine` |
| `community` | Discord, Slack and open-source communities, DevRel, ambassador programs, and customer proof: case studies, references, reviews, expansion. | `community-building`, `customer-marketing` |
| `pr-comms` | Press strategy, announcements, releases, media lists, pitches, founder positioning, launch-platform comms, analyst relations. | `press-kit`, `analyst-relations` |
| `analytics` | North star, metric definitions, tracking plan, attribution, experiment design and significance, dashboard, review cadence. | `measurement` |
| `engineering` | Advisory only. Launch-readiness feedback, a check on technical claims, and a check on the security claims in RFP and questionnaire answers. | None; it runs [`/vital:readiness`](/reference/entry-points/#vitalreadiness) |
| `capital` | Incorporation, the raise-or-bootstrap decision, running a fundraise, non-dilutive paths, the pitch deck. Advisory only. | `incorporation`, `fundraising`, `bootstrapping`, `pitch-deck` |

## When to ask for which

The pages under Disciplines, starting with [Strategy](/disciplines/strategy/), show example
requests for each agent's skills.

You rarely need to name an agent. Describe the work and the right one is chosen.

- Start with `vital-lead` when a request spans more than one discipline or you are not sure where
  to begin.
- Go to a specialist directly for one discipline's work: "how do I position this" reaches
  `strategy`, "what should I charge" reaches `gtm`, "answer this RFP" reaches `sales`.

## Restricted agents

The `engineering` agent has a restricted tool list: Read, Write, Grep, Glob, WebSearch and
WebFetch. It has no Edit and no Bash, so it can read your product and research, and the only files
it writes are its review and the workspace index. It does not build or ship.

The `capital` agent is advisory. See
[What Vital runs and what it does not do](/project/boundaries/#capital-is-advisory).
