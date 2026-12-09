---
title: Asking for work
description: What to put in a request so Vital can start without questions, how it drafts on assumptions, and how to correct, approve or redirect what it produces.
---

You talk to Vital in plain language. This page covers what makes a request work well and what to
expect back.

## What to include

A request that names these lets Vital start without asking:

| Include | Why it matters | Example |
| --- | --- | --- |
| What the product does, in one sentence | Everything is anchored to it | "auto-tags Shopify orders by fulfilment risk" |
| Who buys it | Sets the [segment](/guides/segments/) and the motion | "compliance teams at hospital systems" |
| The price or contract value | Decides self-serve versus sales-led | "$29/month", "ACV around $60k" |
| What they use today | The real competitor is often a spreadsheet or doing nothing | "NetSuite plus email" |
| The timeline | Sizes the plan | "launching in 6 weeks" |
| What already exists | Avoids redoing it | "positioning is in `.vital/positioning.md`" |
| Real numbers and proof you have | Vital will not invent them | "6 design partners, saves controllers about 15 hours a month" |

Compare two requests for the same thing:

```text
help me with my go-to-market
```

```text
Build a GTM plan for Rampart, a vendor-risk-management platform we sell to enterprise security and compliance teams at banks and insurers. ACV target is ~$120k/year, sales cycles run 4-6 months with procurement and a SOC 2 / security review, and the buying committee is a CISO, a compliance lead, and procurement. Positioning and ICP are already done. Assume annual contracts.
```

The first gets intake questions. The second gets a plan.

## Vital drafts first

When something is missing, Vital drafts rather than asks. `positioning` infers the gap, writes
the assumption into the deliverable where you will see it, and delivers the whole thing for you to
correct. `brand-identity` proposes values and labels them `proposed`. When you are not there to
answer, the lead states its assumptions and proceeds. A founder who says "not sure who
it's for" gets one committed answer to react to, not the question handed back.

Two things are never inferred:

- **Strengths.** A differentiator, capability or proof point you have not stated is not presented
  as fact.
- **Evidence.** Numbers, quotes, customer names and certifications are never filled in, even as a
  labelled guess. The gap stays visible as a placeholder naming what is needed:
  `[OPEN: what is needed — who has it]` in page briefs and prototypes,
  `[founder to supply: MRR, month]` in a pitch deck.

To talk a decision through before anything is written, say so: "let's talk through the
positioning first". See
[superpowers](/guides/connectors/#superpowers) for how that conversation runs.

## Correcting a deliverable

Reply with the correction. Vital updates the file and its row in `.vital/INDEX.md`.

```text
The ICP is wrong. It's 3-15 person finance teams, not solo bookkeepers. Update the positioning.
```

A change to positioning makes work derived from the old version stale. Vital lists the stale
files and offers to refresh them; it does not rewrite them unasked. See
[The .vital workspace](/guides/workspace/#3-flag-what-a-positioning-change-invalidates).

## Approving design work

The site-design skills hold each stage as `draft` until you approve it. Approval is something you
say:

```text
The home brief is approved. Go ahead with the wireframe.
```

To move on from an unapproved draft, say that explicitly. Vital records the assumption at the top
of the file it builds. See [Site design](/disciplines/site-design/).

## Naming a skill or an agent

You rarely need to. If the wrong work starts, name what you want:

```text
Use the pricing-strategy skill, not a full GTM plan. I only need tiers and price points.
```

```text
Have the engineering agent check the security claims in .vital/brand.md.
```

## When Vital says no

Some requests get a refusal and an alternative instead of the deliverable: invented customer
quotes, a certification you do not hold, a request to fix product code. See
[When Vital pushes back](/guides/pushback/).
