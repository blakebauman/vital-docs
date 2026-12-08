---
title: Introduction
description: Vital is an AI agency that takes the tech products you build to market. You build and deliver the product; Vital owns the rest of the launch.
---

Vital is a plugin for Claude Code, Cowork, claude.ai and Codex. It adds a go-to-market agency to
your session: a lead orchestrator, 12 specialist agents and 29 skills that cover the work from
company formation through launch.

You build and deliver the product. Vital owns everything else about the launch: strategy, brand,
design, go-to-market, sales, partnerships, marketing, community, PR and measurement. An engineering
advisor gives technical feedback, and a capital advisor covers formation and financing.

## How you use it

Describe what you need.

- A broad request, such as "take my product to market" or "help me launch", goes to the lead. It
  runs intake, names the sequence of work, and brings in the specialists in order.
- A narrow request, such as "write my press release" or "build a content calendar", goes straight
  to the skill that produces it.

Three entry points are there when you want to be explicit: `/vital:launch`, `/vital:status` and
`/vital:readiness`. See [Entry points](/reference/entry-points/).

## What makes it an agency

- **Positioning is the source of truth.** The strategy agent sets it once. Brand, GTM, marketing
  and PR are derived from it, so they tell one story.
- **Deliverables are files.** Each one is saved to a `.vital/` directory in your project and
  listed in `.vital/INDEX.md` with the version of the positioning it assumed. Specialists read the
  index before they write. See [The .vital workspace](/guides/workspace/).
- **Changes are flagged.** When positioning changes, Vital names the deliverables that no longer
  match it and offers to refresh them. It does not rewrite them silently.
- **Specialists push back.** Each skill is tested on a case where the right answer is to refuse or
  to say something unwelcome: a launch that is not newsworthy, a certification you do not hold, a
  raise you should not run.

## Who it serves

Vital focuses on **enterprise and mid-market** clients and supports **small businesses** with a
leaner version of the same work. The segment is set at intake and changes every discipline:

| Segment | Launch shape |
| --- | --- |
| Enterprise | Buying committees, procurement, security and compliance review, analyst relations, phased sales-led launch |
| Mid-market | Self-serve entry with sales assist, land and expand |
| Small business | Product-led, self-serve, fast |

See [Client segments](/guides/segments/) for how each discipline adapts.

## What it does not do

Vital does not build, ship or deliver the product. The engineering agent reviews and advises; it
does not write product code.

The capital work is advisory only. It is not legal, tax, financial or investment advice. See
[What Vital runs and what it does not do](/project/boundaries/).

## Next

- [Install](/start/install/) Vital in your tool.
- Run [your first engagement](/start/first-engagement/).
