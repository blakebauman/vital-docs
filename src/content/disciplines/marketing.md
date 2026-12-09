---
title: Marketing and community
description: Using content-engine, community-building and customer-marketing, with example requests and what each delivers.
---

| Skill | Agent | Saved to |
| --- | --- | --- |
| [`content-engine`](#content-engine) | `marketing` | `.vital/marketing.md` |
| [`community-building`](#community-building) | `community` | `.vital/community.md` |
| [`customer-marketing`](#customer-marketing) | `community` | `.vital/customer-marketing.md` |

## `content-engine`

Designs repeatable programs, each tied to a funnel stage. It takes the ICP from positioning and
the voice from `.vital/brand.md`.

```text
We need a content plan for the 6 weeks leading up to launch. We're Sproutly, a small-business email-marketing tool for local e-commerce shops. Help us build an audience and drive launch signups.
```

```text
Design a launch email sequence and an SEO cluster strategy for Finhorizon, an enterprise financial-planning platform sold to CFOs at large enterprises. ICP and messaging are saved in the project.
```

### What you get

It builds the parts you ask for. Every plan includes the first three.

| Part | Contents |
| --- | --- |
| Objective and funnel map | What the program is for, and which stage it serves |
| Content pillars | Three to five themes tied to the message pillars, with formats, channels and cadence |
| Calendar | Dated. Each slot has the date, channel, format, working title, pillar and funnel stage |
| Campaign | The single message, the sequenced assets, and drafts of the emails, posts and ad copy |
| SEO | Topic clusters, the pillar page and supporting pages for each, in priority order |
| Email flows | Welcome, launch, activation and re-engagement: the trigger, the sequence and drafts |
| Growth loops | At least one loop where output feeds input |

The calendar comes as a spreadsheet when the host has the `xlsx` skill, and as a dated Markdown
table otherwise. It always ships in some form.

### Good to know

- Even a request for a few posts gets each piece tied to a pillar and the one metric the program
  moves.
- For copy you will publish under your own name, it checks for a saved writing-style profile and
  tells you whether it used one. See
  [Host skills](/guides/connectors/#host-skills).
- Search volumes, keyword difficulty and benchmark rates come from a named tool or source, or are
  labelled estimates. Without a tool, clusters are ranked by intent and volumes are marked
  unmeasured. Program metrics are labelled as targets, and looked-up figures get a Sources
  section.
- Where the host supports scheduling, it offers recurring tasks for the content cadence.

## `community-building`

Community is treated as a long-running growth loop, not a launch tactic.

```text
I want to build a community for my open-source project. It's Quantforge, a Rust library for backtesting trading strategies. We have ~800 GitHub stars but almost no contributors. Help me get contributors.
```

```text
We want a private customer community for Northwind, an enterprise supply-chain platform used by large manufacturers. Our CSMs think it'll help retention. What should we build?
```

### What you get

1. **Purpose.** The community's primary job: support, growth, product feedback, contribution, or
   belonging.
2. **Platform.** One primary home, chosen from where the audience already is, and at most two
   satellites.
3. **Structure.** For chat: a small channel list, an onboarding flow, roles, rituals and
   moderation. For open source: the contributor funnel from user to maintainer.
4. **Seeding.** Who to invite first and how to make sure every early message gets a response.
5. **Programs:** ambassadors, events, the content loop, recognition.
6. **Health metrics,** with the two or three that matter and a first-quarter target.

It drafts the assets you ask for: a welcome flow, `CONTRIBUTING.md`, a code of conduct, a channel
list, an event plan.

### For an open-source project

The contributor funnel is the centre of the plan. For each step it removes friction: a README
that shows value in under a minute, a working setup, `CONTRIBUTING.md`, curated good first
issues, issue and pull-request templates, a target time to first response, contributor credit,
a licence and a code of conduct.

### Good to know

- Stars and member counts are treated as awareness. Health is contributors, repeat contributors,
  response time and retention.
- It advises against opening a large empty server to the public.

## `customer-marketing`

Run it once you have customers with real outcomes who are willing to be named.

```text
We have a few happy customers now and want to start using them for growth. We're Batchpoint, a mid-market inventory-management SaaS. Help us build case studies and get more reviews on G2.
```

```text
We're losing late-stage enterprise deals because prospects want reference calls. We're Aegis, an enterprise cybersecurity platform. Stand up a reference program and get us some analyst-grade customer stories.
```

### What you get

| Part | Contents |
| --- | --- |
| Proof map | Which customers to feature: the outcome, the metric, the segment fit, and what each is willing to do |
| Case studies | Interview questions, then the written study, then cutdowns: a quote, a social card, a sales one-pager |
| Testimonials | A way to capture them, a reusable bank, and where each belongs on the site |
| Reviews | Which sites matter, when and how to ask, and how to respond |
| Reference program | A managed pool, the matching logic, reciprocity, and limits so top references are not overused |
| Advocacy | Champions, co-marketing, speaking, referral loops |
| Expansion and retention | Adoption content, feature announcements to the base, upsell and win-back |

### Good to know

- Every quote, metric and logo traces to a real customer who approved it. Nothing is invented,
  including "realistic" numbers for a customer too busy to interview.
- It asks customers for reviews at a success moment. It does not reward positive reviews.
- For enterprise customers, proof needs their legal and communications sign-off. The plan allows
  for the lead time.
