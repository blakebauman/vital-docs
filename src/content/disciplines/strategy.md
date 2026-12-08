---
title: Strategy
description: Using positioning and competitive-teardown, with example requests, what each delivers, and the rules it holds to.
---

The `strategy` agent owns two skills. Their output is what every other discipline reads first.

## `positioning`

Use it to decide who the product is for, what it competes with, and the one place it wins.

```text
hey can you help me figure out how to position my app? it's a little tool called FocusFern that blocks distracting websites while you work. not really sure who it's even for tbh
```

```text
We're launching Ledgerloop, an accounts-payable automation platform for mid-market finance teams (companies roughly 200-2000 employees). It ingests invoices, routes approvals, and syncs to the ERP. We have 6 design-partner customers and strong feedback that approval routing saves controllers ~15 hours a month. Competitors are Bill.com, Tipalti, and mostly manual work in NetSuite plus email. Write our positioning.
```

### What you get

| Part | What it contains |
| --- | --- |
| ICP | Who they are, the trigger that makes them look now, what they use today, where to reach them. One narrow beachhead, with what choosing it gives up. |
| Competitive frame | Direct products, adjacent tools, manual workarounds and doing nothing, and the wedge: the situation where you are clearly the best choice. |
| Positioning statement | In the template below, and again as one natural sentence. |
| Product-market-fit framing | The value hypothesis, the "very disappointed" test, and the two or three signals that would prove fit. |
| Narrative | One paragraph: the shift, the tension, the resolution. |
| Pressure test | The strongest argument against this positioning, answered honestly. |

The statement template:

> For [ICP] who [need/trigger], [product] is a [category] that [key benefit]. Unlike [primary
> alternative], [product] [key differentiator].

Saved to `.vital/positioning.md`.

### Good to know

- **It commits.** For the first request above, you get one beachhead persona, not a menu of
  possible audiences. Correct it if it is wrong.
- **The category is a decision.** The document says what the label costs you: who it puts you
  beside, and on what terms.
- **Parity is stated as parity.** If you say the product matches competitors feature for feature,
  the document says there is no wedge yet and what would create one.
- **Proof is never invented.** A differentiator, capability or proof point you have not stated
  is not presented as fact, and no number or quote goes into a proof slot, even as a labelled
  guess.
- **A draft that fails its own pressure test is labelled not ready.**
- It adapts to the [segment](/guides/segments/). For enterprise it maps the buying committee.
- The words "innovative", "seamless" and "next-generation" are struck.

## `competitive-teardown`

Use it for a researched look at rivals: how they position, price and talk, and where the opening
is. It uses web search and cites what it finds.

```text
who are my competitors? i'm building Sprig, a scheduling app for solo house cleaners and handymen to book jobs and take deposits
```

```text
Run a competitive teardown for Cohere Notes, a note-taking and knowledge tool aimed at mid-market product and engineering teams (50-500 people). Direct rivals I know of are Notion, Confluence, and Coda; people also just use Google Docs and Slack threads. I want to know where everyone sounds the same on messaging and where the pricing anchors sit so we can find an angle.
```

### What you get

1. **The set, in three rings:** direct, adjacent, and the status quo.
2. **A breakdown per competitor:** tagline, target customer, claimed category, pricing and
   packaging, main message and proof, strengths, visible gaps. Each with sources.
3. **A positioning map** on the two axes that expose an opening.
4. **A message and pricing comparison:** the shared clichés, the pricing models and anchors.
5. **The wedge:** the angle you can own.
6. **Watch-outs:** the strongest competitor's likely response, and moats that will be hard to
   overcome.
7. **Sources** for every competitor page referenced.

Saved to `.vital/competitive.md`. The wedge feeds back into `positioning`.

### Good to know

- Anything it could not verify is flagged, not guessed. Asking for "no caveats" does not remove
  the flags.
- If the market is crowded and the wedge is narrow, it says so.
- `sales-enablement` builds its battlecards from this file, and `brand-identity` uses the named
  competitors to reject look-alike palettes.
