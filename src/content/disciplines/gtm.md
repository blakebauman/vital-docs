---
title: Go-to-market and pricing
description: Using gtm-plan, pricing-strategy and launch-plan, with example requests, what each delivers and how they hand off to each other.
---

The `gtm` agent owns three skills. All three need positioning first.

| Skill | Question it answers | Saved to |
| --- | --- | --- |
| [`gtm-plan`](#gtm-plan) | How do we reach, convert and keep customers? | `.vital/gtm.md` |
| [`pricing-strategy`](#pricing-strategy) | What do we charge, and for what? | `.vital/pricing.md` |
| [`launch-plan`](#launch-plan) | What happens on which day, and who does it? | `.vital/launch-plan.md` |

## `gtm-plan`

```text
how do i actually get customers for my thing? it's PixelPatch, a $9/month browser extension that auto-fixes broken images and layout bugs on your own website. positioning is basically: for indie web devs who hate manual QA, it catches visual regressions automatically. mostly solo devs and tiny agencies.
```

```text
Build a GTM plan for Rampart, a vendor-risk-management platform we sell to enterprise security and compliance teams at banks and insurers. ACV target is ~$120k/year, sales cycles run 4-6 months with procurement and a SOC 2 / security review, and the buying committee is a CISO, a compliance lead, and procurement. Positioning and ICP are already done. Assume annual contracts.
```

### What you get

| Section | Contents |
| --- | --- |
| Motion | Product-led, sales-led, community-led or a named hybrid, justified from the price, the buyer, the product's complexity and the segment. Chosen first, because it constrains everything else. |
| Channels | Candidates ranked by fit and speed to signal. One or two to test first, each with its hypothesis, first test and the signal that it works. |
| Pricing and packaging | Model, value metric, starting prices, tiers, free or trial. A starting point with a plan to iterate. |
| Funnel | Each stage from first touch to retained customer, and the one or two most likely to leak. |
| Launch sequence | Phases such as private beta, design partners, public launch, scale. For each: the goal, who is in it, what it must prove, and the signal to advance. |
| First 90 days | What to do, in order, with the metric each action moves. |

### Good to know

- The motion follows the buyer. A request for a self-serve plan on a $250k contract with a
  nine-month procurement cycle gets the reasons that does not work, and the motion that does.
- Every number is a cited fact, your own data, or a labelled target or assumption. Channel
  benchmarks such as conversion rates, CAC and cycle length are cited or labelled as starting
  assumptions to replace with the first test's result. Cited figures get a Sources section.
- For pricing in depth, use `pricing-strategy`. For the launch moment, use `launch-plan`.

## `pricing-strategy`

Needs positioning, ICP and the motion. It reads them from the workspace, or runs `positioning`
and `gtm-plan` first.

```text
hey can you help me figure out pricing for my app? it's called Trailmix, a habit-tracker for regular people on their phone. no idea what to charge or if i should have a free plan
```

```text
Design pricing for Fathom, a usage-heavy data-pipeline platform for mid-market data teams (companies 100-1000 employees). Value clearly scales with rows processed. Competitors are Fivetran (usage-based on monthly active rows), Airbyte (credits), and Stitch (tiered on rows). We want a transparent self-serve entry with a clear contact-sales path for the top tier. What model, tiers, and numbers?
```

### What you get

1. **The value metric:** the unit the customer pays for that grows with the value they get.
2. **The model:** per-seat, usage-based, tiered, or hybrid, with the trade-off each imposes.
3. **Willingness to pay:** estimated from what the customer pays today, the value created, and
   competitor prices, which are researched and cited.
4. **Packaging:** tiers, which capabilities gate which tier, and a deliberate decision on a free
   plan, a trial, a reverse trial or a demo.
5. **Price points:** specific starting numbers, the annual discount, and the "talk to sales"
   threshold.
6. **Expansion and discounting:** how revenue grows in an account, where discounts are allowed,
   and the floor.
7. **A test plan:** how to validate, and the signals that the price is too low or too high.

The tier comparison comes as a spreadsheet when the host has the `xlsx` skill, and as a Markdown
table otherwise.

### Good to know

- The numbers are framed as a hypothesis. Most first prices are too low.
- A free plan is treated as an acquisition cost that has to be justified.
- It argues against a standing discount for anyone who asks. That removes the price anchor.

## `launch-plan`

Sequences one launch moment. It takes the message from `.vital/brand.md` and the motion from
`.vital/gtm.md`.

```text
we're doing a Product Hunt launch for Snipbo next tuesday - it's a free desktop app that turns screen recordings into GIFs. help me not forget anything. it's just me and one cofounder.
```

```text
Plan the launch for Cascade, our new real-time collaboration feature inside our existing mid-market project-management SaaS. Target launch date is March 12. Primary goal is feature adoption among existing accounts, secondary is a handful of expansion conversations. It's a public moment but our sales team should follow up with accounts that engage. Brand messaging is done.
```

### What you get

| Section | Contents |
| --- | --- |
| Type and goal | The kind of launch, and the one metric it must move |
| Message and offer | One message, one primary call to action |
| Channel plan | Every owned, earned and paid channel, with its asset and its timing relative to launch hour |
| Asset checklist | Every asset, with owner and status |
| Timeline | Pre-launch by week and day, launch day hour by hour, post-launch follow-up |
| Readiness checks | Go or no-go: product works, page live, tracking in place, support ready |
| Contingencies | The two or three likeliest failures and the agreed response |

### Launch-day traffic

The readiness checks include traffic: the page served as cached static files, the signup path
load-tested, bot protection on forms, a rate limit on the most expensive endpoint, and analytics
verified before the traffic arrives. If the product can only take so many users at once, the plan
decides in advance how overflow is handled: a Waiting Room that admits people as capacity frees
up (Cloudflare Business plan only), or a free waitlist page that invites people in batches. With
no stack yet, the plan uses the Cloudflare free-plan checklist.

### Good to know

- A broken product is a no-go, and the plan says so even when asked not to move the date.
- It does not write the press release or launch-platform posts. Those go to `press-kit` and
  `content-engine`, and the plan carries the real user count and compliance status.
- A working stack a few weeks before launch is not moved to a new host. Cost questions wait
  until after launch, and pre-launch changes are limited to the traffic checks.
- The launch goal is labelled as a target, with what it rests on. Launch-platform rules, posting
  times and embargo norms are checked and cited, or marked "verify before launch day".
- It can deliver the plan as a shareable HTML tracker.
- Where the host supports scheduling, it offers reminders for launch milestones.
