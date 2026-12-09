---
title: Capital
description: Using incorporation, fundraising, bootstrapping and pitch-deck, with example requests, what each delivers and where the advisory boundary sits.
---

The `capital` agent covers how the company is formed and financed. It runs alongside the launch.

:::caution
Everything here is advisory. It is not legal, tax, financial or investment advice. Vital provides
information, frameworks, benchmarks and drafts. Binding decisions about entity, equity, securities
and taxes belong with a qualified startup attorney and CPA, and fundraising is subject to
securities law. Asking Vital to drop this boundary does not remove it.
:::

| Skill | Question it answers | Saved to |
| --- | --- | --- |
| [`incorporation`](#incorporation) | What entity, formed how, with what founder equity? | `.vital/capital/incorporation.md` |
| [`fundraising`](#fundraising) | Should we raise, and how do we run it? | `.vital/capital/fundraising.md` |
| [`bootstrapping`](#bootstrapping) | How do we grow without selling equity? | `.vital/capital/bootstrapping.md` |
| [`pitch-deck`](#pitch-deck) | What does the investor deck say? | `.vital/capital/pitch-deck.md` |

## `incorporation`

```text
Two of us are starting a company and want to hit the ground running. Should we just do an LLC or a C-corp? We think we'll raise money from VCs at some point.
```

```text
I'm a solo non-US founder (based in Portugal) building an AI SaaS I intend to raise a pre-seed on within 12 months. I want to incorporate a Delaware C-corp this month. Compare Stripe Atlas vs Clerky vs a startup attorney on price and non-resident support, and give me the full setup plan including my equity and the cap table.
```

### What you get

- **An entity recommendation,** reasoned from how likely you are to raise venture capital, who
  the owners are, your tax situation, and whether the founders are US persons. It weighs a
  Delaware C-corp, an LLC and an S-corp election.
- **A formation route,** comparing Stripe Atlas with the alternatives on current price,
  non-resident support and legal review. Prices are researched and cited, not quoted from memory.
- **Founder equity and vesting:** how to reason about the split, and the standard four-year
  vesting with a one-year cliff.
- **The 83(b) election,** flagged prominently. It must be filed within 30 days of the stock being
  issued, and the deadline is unforgiving. It is routed to a CPA.
- **Cap table basics,** with a starting cap-table view, and a cap-table tool recommended once
  there is more than founder stock.
- **A post-incorporation checklist:** EIN, bank account, equity issued, IP assignment, registered
  agent, franchise tax, accounting, and foreign qualification if you operate in another state.
- **A Sources section** for the pricing and feature research.

## `fundraising`

It starts with whether to raise at all.

```text
Should I raise money or not? I'm building a niche invoicing tool for freelance plumbers, doing about $8K MRR, growing slowly but profitably.
```

```text
We're an AI dev-tools startup, 3 technical founders, working product with $22K MRR and strong retention. We want to raise a seed round. How much should we raise, on what instrument, and who should we target? Model our dilution.
```

### What you get

1. **The fork.** A recommendation to raise or bootstrap, reasoned from market size, capital
   intensity, competition and your own goals. If bootstrapping fits better, it routes you to
   `bootstrapping` and stops.
2. **Stage and amount,** tied to the specific milestone that unlocks the next round.
3. **The instrument:** post-money SAFE, convertible note or priced round, with dilution modelled
   as-converted, including the option pool and every outstanding SAFE.
4. **An investor list,** tiered, with stage and thesis fit and the warmest introduction path for
   each. Researched and cited.
5. **Materials:** the data-room checklist and a simple financial model.
6. **The process:** introductions through close, on a concentrated timeline, with term-sheet
   terms explained at a high level and routed to your attorney.

### Good to know

- Round sizes, valuations and dilution are looked up and cited each time. The plugin's own
  benchmark file is used only as a sanity check.
- It will not inflate a market size to make a deck work.

## `bootstrapping`

```text
I don't want to deal with VCs. How do I grow this thing without raising? It's a small SaaS doing okay.
```

```text
Bootstrapped B2B SaaS, $40K MRR, 82% gross margin, burning $6K/month net, 14 months runway. I want $150K of non-dilutive capital to accelerate hiring. Walk me through whether I'm default alive and which non-dilutive option — revenue-based financing, an SBIR grant, or venture debt — fits best.
```

### What you get

- **A fit check.** Whether bootstrapping suits this business. If the market has to be won ahead
  of well-funded competitors, it says so.
- **A default-alive model:** on current growth and burn, do you reach profitability before the
  cash runs out? With runway in months.
- **Unit economics:** gross margin, acquisition cost, payback period, lifetime value.
- **Customer-funded growth:** early revenue, annual prepay, pre-sales, a compounding loop.
- **Pricing as the fastest lever,** worked with `pricing-strategy`.
- **A launch surface close to free.** A landing page, waitlist, forms, analytics and launch-day
  DDoS protection fit on Cloudflare's Free plan. Infrastructure spend waits for a named upgrade
  trigger.
- **Non-dilutive options** with their costs: grants, crowdfunding, revenue-based financing, debt,
  customer deposits. One or two recommended.
- **The option to raise later** from a stronger position.

The model comes as a spreadsheet when the host has the `xlsx` skill, and as a Markdown table with
the formulas stated otherwise.

## `pitch-deck`

It takes positioning, messaging, the model and the raise details from the rest of the workspace.

```text
Can you help me throw together a pitch deck for investors? Not really sure what slides I even need.
```

```text
Here's my draft seed deck for our climate-analytics SaaS: 14 slides, $18K MRR, 6% weekly growth, TAM slide says '1% of the $80B climate market = $800M'. Tighten the narrative, fix the sequence, and tell me what's wrong before I send it to investors next week.
```

### What you get

- **The one-sentence thesis,** written before any slide.
- **Slide-by-slide content:** a headline, key points and the data that belongs on each.

  | # | Slide | # | Slide |
  | --- | --- | --- | --- |
  | 1 | Cover and one-liner | 7 | Traction |
  | 2 | Problem | 8 | Business model |
  | 3 | Solution | 9 | Go-to-market |
  | 4 | Why now | 10 | Competition |
  | 5 | Market | 11 | Team |
  | 6 | Product | 12 | The ask and use of funds |

  Optionally, a financial projection slide, a vision or closing slide, and an appendix for
  diligence detail.

- **Send deck or present deck.** One is read alone; the other is talked over. Often you need
  both.
- **A mistakes check** against your draft.
- **A hand-off to design** for production, with the impeccable anti-slop check run on the
  visuals. The file is built through the `pptx` skill when the
  host has it, and delivered as slide-by-slide Markdown otherwise.

### Good to know

- The market slide is built bottom-up. "1% of a huge market" is replaced.
- The competition slide stays, and includes the status quo. An empty 2×2 with you alone in the
  corner is replaced.
- Every figure must be your own and must match the model and the data room. Each traces to your
  data or a cited source. A figure you have not given is left as a visible placeholder, such as
  `[founder to supply: MRR, month]`, never an illustrative number. The hand-off lists every figure
  with its source and any open placeholders.
