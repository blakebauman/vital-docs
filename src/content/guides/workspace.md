---
title: The .vital workspace
description: Where Vital saves each deliverable, how INDEX.md records what exists, and what happens to downstream work when positioning changes.
---

Every major deliverable is saved to a `.vital/` directory at the root of your project. The next
session and the next specialist read it and build on it, so an engagement continues where it
stopped.

## The three rules

Every specialist follows these, in order.

### 1. Read before generating

Before producing anything, a specialist reads `.vital/INDEX.md`, then the deliverables its work
depends on. It always reads `.vital/positioning.md`.

- If a dependency exists, it is used. Positioning, messaging and ICP are not derived a second time.
- If a dependency is missing, the specialist says so, then either runs the skill that produces it
  or states the assumption it is working from.
- If a dependency is [stale](#3-flag-what-a-positioning-change-invalidates), it is reconciled
  before anything is built on it.

### 2. Write back and update the index

The deliverable is saved to its [path](#paths), and its row in `.vital/INDEX.md` is added or
updated. The index is created if it does not exist:

```markdown
# Vital engagement index

| Deliverable | Path | Updated | Derived from |
| --- | --- | --- | --- |
| Positioning, ICP, wedge, narrative | `.vital/positioning.md` | 2026-03-04 | — |
| Brand & messaging architecture | `.vital/brand.md` | 2026-03-06 | positioning @ 2026-03-04 |
| GTM plan | `.vital/gtm.md` | 2026-03-07 | positioning @ 2026-03-04 |
```

`Derived from` records the positioning version the work assumed: the positioning row's `Updated`
date at the time it was read. Dates are the real current date. If Vital cannot determine it, it
writes `unknown`.

### 3. Flag what a positioning change invalidates

A specialist may challenge an assumption in the brief and change the positioning. When
`.vital/positioning.md` changes:

1. The file is updated and its `Updated` date in the index moves forward.
2. Every row whose `Derived from` names the older date is now stale.
3. Vital tells you which files are stale and what changed, and offers to refresh them.

Staleness is a flag. Vital does not rewrite downstream work on its own, and it does not leave it
contradicting the new positioning without telling you. You decide what to refresh.

[`/vital:status`](/reference/entry-points/#vitalstatus) reports stale deliverables at any time
without changing anything.

## Paths

| Deliverable | Path |
| --- | --- |
| Positioning, ICP, competitive wedge, narrative | `.vital/positioning.md` |
| Competitive teardown | `.vital/competitive.md` |
| Brand and messaging architecture | `.vital/brand.md` |
| Art direction and design assets | `.vital/design/` |
| Visual identity record and brand board | `.vital/design/brand-profile.json`, `.vital/design/brand-board.html` |
| Page briefs | `.vital/design/briefs/<page>.md` |
| Site map | `.vital/design/briefs/_site.md` |
| Wireframes | `.vital/design/wireframes/<page>.html` |
| Page prototypes | `.vital/design/prototypes/<page>-<variant>.html` |
| Prototype review log and hand-off | `.vital/design/prototypes/NOTES.md` |
| GTM plan | `.vital/gtm.md` |
| Pricing and packaging | `.vital/pricing.md` |
| Launch plan | `.vital/launch-plan.md` |
| ABM program | `.vital/abm.md` |
| RFP and security answer bank | `.vital/rfp-answer-bank.md` |
| Content and campaigns | `.vital/marketing.md` |
| Customer marketing and proof | `.vital/customer-marketing.md` |
| Community strategy and assets | `.vital/community.md` |
| Press kit and media | `.vital/press-kit/` |
| Show HN plan | `.vital/press-kit/show-hn.md` |
| Analyst relations | `.vital/analyst-relations.md` |
| Sales playbook, battlecards and pipeline | `.vital/sales-enablement.md` |
| Partnerships and channel program | `.vital/partnerships.md` |
| Measurement plan, tracking plan and dashboard | `.vital/measurement.md` |
| Launch-readiness and technical-claim review | `.vital/engineering-review.md` |
| Incorporation plan | `.vital/capital/incorporation.md` |
| Fundraising plan | `.vital/capital/fundraising.md` |
| Bootstrapping plan | `.vital/capital/bootstrapping.md` |
| Pitch deck | `.vital/capital/pitch-deck.md` |
| Engagement index | `.vital/INDEX.md` |
| impeccable's product context, only when impeccable is in use | `PRODUCT.md`, at the project root |

The paths are fixed so the next session can find earlier work.

## What a workspace looks like

A mid-market engagement partway through its site design:

```text
.vital/
  INDEX.md
  positioning.md
  competitive.md
  brand.md
  gtm.md
  pricing.md
  measurement.md
  design/
    brand-profile.json
    brand-board.html
    briefs/
      _site.md
      home.md
      pricing.md
    wireframes/
      home.html
    prototypes/
      home-a.html
      home-b.html
      NOTES.md
```

## Draft and approved

The site-design files carry a status as well as a date. A brand record, a brief, a wireframe or a
prototype starts as `draft` and becomes `approved` only when you say so. Later stages build on
approved work, or on a draft you have explicitly told Vital to proceed from. Changing an approved
brand record returns it to `draft`. See [Site design](/disciplines/site-design/).

## Markers you will see in the files

| Marker | Where | Meaning |
| --- | --- | --- |
| `[OPEN: what is needed — who has it]` | Briefs, wireframes, prototypes | A fact Vital does not have and will not invent |
| `observed`, `stated`, `proposed` | The brand record | Where a visual value came from |
| `unverified` | The brand record | Something a source could not confirm, such as rendered layout |
| An assumption, stated in place | Positioning and other drafts | Something inferred for you to correct |
| A Sources section | Research deliverables | The pages each researched claim came from |

## The session-start hook

In Claude Code, Cowork and Codex, one hook runs when a session starts. If the project has a
`.vital/` directory, it prints `.vital/INDEX.md` into the session, up to 8,000 bytes. If the index
is missing, it lists up to 60 Markdown files under `.vital/` and asks for the index to be rebuilt.
If there is no `.vital/` directory it prints nothing.

The hook reads only that directory, writes nothing, reads no environment variables and makes no
network calls. See [What Vital runs](/project/boundaries/#what-runs-on-your-machine).
