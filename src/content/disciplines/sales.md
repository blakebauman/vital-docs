---
title: Sales and partnerships
description: Using sales-enablement, abm-playbook, rfp-response and partnerships, with example requests and what each delivers.
---

Vital does not sell for you. It produces the playbook, the words and the materials; your founders
and reps run the conversations.

| Skill | Agent | Saved to |
| --- | --- | --- |
| [`sales-enablement`](#sales-enablement) | `sales` | `.vital/sales-enablement.md` |
| [`abm-playbook`](#abm-playbook) | `sales` | `.vital/abm.md` |
| [`rfp-response`](#rfp-response) | `sales` | `.vital/rfp-answer-bank.md` |
| [`partnerships`](#partnerships) | `partnerships` | `.vital/partnerships.md` |

## `sales-enablement`

For any motion where a person sells.

```text
We're Tollgate — contract lifecycle management sold to legal and procurement teams at mid-market companies. ACV around $45k, cycles run 6-8 weeks, we have 5 AEs. Last quarter we won 11 of 38 and in 14 of the 27 losses the buyer either went to Ironclad or just stayed on DocuSign CLM. Right now every rep has their own deck and their own answer to 'how are you different from Ironclad' — two of them have started telling prospects that Ironclad 'can't do redlining in Word', which I'm fairly sure stopped being true a while ago. I need real battlecards and an objection doc I can roll out at SKO.
```

A technical founder with their first enterprise inbound is an equally good fit:

```text
i'm the technical cofounder of a dbt monitoring tool. 22 paying teams, all self-serve. three much bigger companies just came in inbound asking about SSO and SOC 2 and 'who's our AE'. i have never sold anything in my life. i do have a friend who was VP Sales at a Series C company, he'd come on for $180k base plus points. do i just hire him? and what am i supposed to say on these calls in the meantime
```

### What you get

| Section | Contents |
| --- | --- |
| Who sells | Whether founders should still be selling, and the signals for and against a first sales hire |
| Qualification | One framework adapted to your product, with explicit disqualification: the three profiles to walk away from |
| Discovery | The questions for pain, cost, status quo, buying process and people, plus the recap email that plays discovery back to the buyer |
| Demo | A three-to-five beat narrative with the "aha" moment named, what to cut, and honest answers to the trap questions |
| Collateral | Sales deck, one-pager, business case, and a battlecard per named competitor |
| Objections | The ones you will hit, split into those to answer and those to respect |
| Pipeline | Stages with exit criteria that are observable buyer actions |

### Good to know

- Battlecards say where the competitor wins. A claim about a competitor that is no longer true is
  corrected, because buyers check.
- It reads `.vital/competitive.md` for the battlecards and `.vital/customer-marketing.md` for
  proof.
- For a small business it mostly recommends no sales conversation: a founder demo script, an
  objection FAQ and a "talk to us" path.
- It will not write outreach with a deadline or scarcity that does not exist.

## `abm-playbook`

For enterprise and upper mid-market: pick the accounts first, then create demand inside them.

```text
We sell a workforce-management SaaS to enterprise retailers. Here are 40 accounts our founder-led sales motion wants to land this year (no dedicated sales team yet). Build the full ABM program with buying-committee maps and a shared account tracker.
```

### What you get

- **An account profile and a scored target list**, scored on fit and on observable intent.
- **Tiers:** one-to-one, one-to-few and one-to-many, with how many accounts and how much effort
  each gets.
- **Buying-committee maps** for the top tier: economic buyer, champion, technical evaluator,
  users and blockers, each with what they care about, their objection, and the content that moves
  them.
- **Plays** tied to a committee role and a stage.
- **Orchestration** between marketing and whoever sells.
- **Account-level metrics**, not lead volume.

The target list and account plans come as a spreadsheet when the host has the `xlsx` skill, and as
Markdown tables otherwise.

### Good to know

- It will not invent contacts, titles or intent scores.
- At a low account value with no one to sell, it says the economics do not work.

## `rfp-response`

For the gates that stall enterprise deals: RFPs, security questionnaires and procurement.

```text
A big prospect just sent us a security questionnaire and we have no idea how to answer it. Help?
```

```text
We're responding to a formal RFP from a healthcare system for our clinical-scheduling platform. We have SOC 2 Type II and HIPAA readiness but no ISO 27001 and no SSO yet. Draft the RFP response plus the buyer-enablement kit our champion needs to sell us internally.
```

### What you get

- **A reusable answer bank:** each common question, the approved answer, the evidence, and a
  status of yes, roadmap or no. This is the asset that carries over to the next deal. It comes as
  a spreadsheet when the `xlsx` skill is available, and as a markdown table when it is not.
- **The drafted responses.** RFP answers lead with the direct response, then the proof. Security
  answers are factual, with a compensating control or roadmap date for each gap. For
  procurement, it prepares the standard artifacts and flags the terms likely to need negotiation.
- **A buyer-enablement kit:** a security one-pager, a trust overview, a business-case one-pager,
  and an implementation overview.
- **A gap list:** what is blocking enterprise deals, the effort to close each, and the honest
  interim answer.

### Good to know

:::caution
Accuracy is the rule. Vital never states a certification, control or capability you do not have,
and flags unverified claims for you to confirm. You own the accuracy of security and legal
representations.
:::

- Tell it your real posture up front: certifications, SSO, encryption, data residency,
  subprocessors, backups.
- It may route technical claims to the `engineering` agent for a credibility check.

## `partnerships`

Starts with whether to partner at all.

```text
Bramble — revenue-recognition automation for B2B SaaS finance teams. $6.4M ARR, 210 customers, ACV about $38k, gross margin 78%. We sell direct with 4 AEs. Three things landed on my desk this quarter and I have to pick: deeper NetSuite and Sage Intacct sync, listing on the NetSuite SuiteApp marketplace and the Salesforce AppExchange, and a NetSuite implementation firm that wants to refer us into their clients for a 20% referral fee, with first-year exclusivity in North America. I have budget for one BD hire and roughly two engineers' worth of integration capacity. Which of these, who exactly do we target, and what do I actually send the partner?
```

### The first question

Before any program is designed, four things are answered:

1. What job is the partnership doing: distribution, product completeness, credibility or access?
2. What does the partner get, in their own metrics?
3. Are you too early?
4. Is a lighter structure enough: an integration, a marketplace listing, a content collaboration?

If the answer is "not yet", Vital says so and stops.

### What you get, when the answer is yes

| Section | Contents |
| --- | --- |
| Type | Integration, marketplace listing, referral, agency or SI, reseller, co-marketing, or OEM, matched to the job |
| Targets | A short list scored on reach, motivation and effort, researched and cited |
| The pitch | Written in the partner's terms, with a one-page brief their internal champion can forward |
| Deal structure | Economics checked against your real margin, who owns the customer and support, term and exit, deal registration |
| Activation | Training, demo environment, collateral, a named contact on each side, the first 90 days |
| Measurement | Partner-sourced and partner-influenced pipeline kept separate, activation rate, and a sunset rule |

### Good to know

- Economics are checked against `.vital/pricing.md`. A 30% reseller margin on a 40% gross margin
  is reported as a loss, not a channel.
- It recommends against early exclusivity.

:::note
Vital drafts the commercial shape: economics, responsibilities and term. Your attorney drafts and
reviews the agreement.
:::
