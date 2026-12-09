---
title: How an engagement runs
description: The ten phases of a Vital engagement, which agent and skills own each, and the enterprise, site-design and capital tracks that run alongside.
---

An engagement is the full run from intake to one launch plan. The lead adapts it to what you
already have and to your [segment](/guides/segments/), and skips phases you have covered.

For two engagements followed from the first request, see [Worked examples](/guides/examples/).

## The default flow

| # | Phase | What happens | Agent | Skills |
| --- | --- | --- | --- | --- |
| 1 | Intake and scope | Product, ideal customer, segment, what "launch" means, timeline, effort. The lead names the sequence it will run. | `vital-lead` | `vital-playbook` |
| 2 | Strategy | Positioning, ICP, competitive wedge, narrative. Everything later is derived from this. | `strategy` | `positioning`, `competitive-teardown` |
| 3 | Brand | Value proposition, messaging architecture, voice, and naming if needed. | `brand` | `brand-messaging` |
| 4 | Design | Art direction and launch assets, built for Adobe Express and the Adobe suite. | `design` | `design-brief` |
| 5 | GTM | Motion, channels, pricing, funnel, phased launch. | `gtm` | `gtm-plan`, `pricing-strategy` |
| 6 | Measurement | North star, the tracking plan your engineers implement, the dashboard. | `analytics` | `measurement` |
| 7 | Demand and distribution | Content, press, sales, partners and community, in parallel, as the motion calls for. | several | see [below](#demand-and-distribution) |
| 8 | Engineering check | Launch readiness and a review of every technical claim. | `engineering` | [`/vital:readiness`](/reference/entry-points/#vitalreadiness) |
| 9 | Launch | Sequence and coordinate the launch moment. | `gtm` | `launch-plan` |
| 10 | Synthesize | One launch plan with timeline, owners and next actions. | `vital-lead` | `vital-playbook` |

Before you see the positioning (end of phase 2) or the final plan (phase 10), the lead runs a
builder check: a fresh reader given only the document lists what they would have to guess, and
those gaps are closed or put to you. Where no separate reader can be started, the lead rereads
the file in a separate pass and tells you it was a self-check. The lead also works from the files
in `.vital/`, not from specialists' summaries of them.

Measurement comes before anything ships. Instrumentation that is added after launch cannot
measure the launch.

### Demand and distribution

Phase 7 runs only the parts your motion needs:

| Work | Agent | Skills |
| --- | --- | --- |
| Content engine and campaigns | `marketing` | `content-engine` |
| Press and launch-platform comms | `pr-comms` | `press-kit` |
| The sales playbook, for a motion where a person sells | `sales` | `sales-enablement` |
| Partner channels, when distribution runs through someone else | `partnerships` | `partnerships` |
| Community and customer proof | `community` | `community-building`, `customer-marketing` |

A self-serve small-business launch does not get a sales playbook or a partner program. The
`partnerships` skill starts by asking whether to partner at all, and sometimes recommends that you
do not.

## The enterprise track

For enterprise and upper mid-market engagements, three skills address the places where enterprise
launches stall:

| Skill | When | What it covers |
| --- | --- | --- |
| `abm-playbook` | During GTM | Named-account targeting, buying-committee maps, orchestrated plays |
| `analyst-relations` | Alongside PR | Gartner, Forrester and IDC briefings, narrative, ranked-report preparation |
| `rfp-response` | When a deal reaches procurement | RFPs, security questionnaires, procurement enablement, a reusable answer bank |

`rfp-response` sends every security claim to the engineering advisor before it goes out.

## The site-design track

When the launch needs a site or page worked through with options and review, the design agent runs
four skills in stages. Each stage waits for your approval before the next starts.

| Stage | Skill | Produces | Saved to |
| --- | --- | --- | --- |
| 1 | `brand-identity` | The visual identity as one sourced record, a palette choice and a brand board | `.vital/design/brand-profile.json`, `.vital/design/brand-board.html` |
| 2 | `page-briefs` | Each page's job, messages and final copy, plus a site map of shared sections | `.vital/design/briefs/` |
| 3 | `wireframes` (optional) | Grey, annotated page structure, to settle order before visual design | `.vital/design/wireframes/` |
| 4 | `prototypes` | Branded HTML page variants, reviewed and iterated until you approve | `.vital/design/prototypes/` |

Your engineers build the production site from the approved prototype. `design-brief` still covers
art direction and one-off launch assets. Each stage is described in
[Site design](/disciplines/site-design/).

## The capital track

The `capital` agent runs alongside the launch. It covers how the company is formed and financed.

| Skill | What it covers |
| --- | --- |
| `incorporation` | Entity choice, Delaware C-corp through Stripe Atlas and the alternatives, founder equity and vesting, 83(b), cap table. Usually first, before or alongside strategy. |
| `fundraising` | Whether to raise, stage and amount, SAFEs and priced rounds, valuation and dilution, investor list, data room |
| `bootstrapping` | Default-alive, unit economics, customer-funded growth, non-dilutive funding |
| `pitch-deck` | The fundraising narrative and slide sequence. It takes positioning, traction and the model from the rest of the engagement. |

Each skill is described in [Capital](/disciplines/capital/).

Raising or bootstrapping is a decision to make deliberately. A raise is often timed around the
launch: raise on launch traction, or bootstrap to a launch that funds itself.

:::caution
Everything in the capital track is advisory. It is not legal, tax, financial or investment advice.
Binding decisions about entity, equity, securities and taxes belong with a qualified startup
attorney and CPA, and fundraising is subject to securities law.
:::

## The rules the lead works by

- **One narrative.** Positioning is set once and everything else expresses it.
- **Reuse before generating.** Every specialist reads the [workspace](/guides/workspace/) first
  and writes back to it.
- **You build; Vital launches.** A request to build, fix or ship the product is redirected to you,
  with the engineering review offered instead.
- **Always legible.** You should know what is done and what is next. Multi-phase engagements use a
  task list.
- **Every deliverable changes what you do next.** One that does not is not produced.
