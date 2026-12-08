---
title: Press and analysts
description: Using press-kit and analyst-relations, including Product Hunt and Show HN, with example requests and what each delivers.
---

The `pr-comms` agent owns two skills.

| Skill | Use it for | Saved to |
| --- | --- | --- |
| [`press-kit`](#press-kit) | The angle, the release, the media list, pitches, launch-platform copy | `.vital/press-kit/` |
| [`analyst-relations`](#analyst-relations) | Gartner, Forrester and IDC, for enterprise | `.vital/analyst-relations.md` |

## `press-kit`

```text
We're launching our new app next week and I want to get some press. Can you help?
```

```text
We're an enterprise data-observability platform (Series B, sells to Fortune 500 CISOs and data engineering leaders). We just shipped an AI-driven anomaly-detection engine and have three named F500 customers willing to be referenced. Build the full press and launch-comms package for the announcement, targeting trade and vertical tech press.
```

### What you get

1. **The angle.** Two or three candidates and the strongest one. "We launched a product" is not
   news, so the launch is tied to a trend, a tension, a data point, a new capability or a founder
   story.
2. **A media list.** Specific journalists who cover this beat: name, outlet, what they cover, a
   recent relevant piece, and why they fit. Researched and cited. Ten well-matched names, not two
   hundred.
3. **The press release:** a headline that states the news, a lead, supporting detail, a founder
   quote for you to approve, boilerplate and contacts.
4. **A pitch per priority journalist,** a few sentences each, with a subject line.
5. **Launch-platform copy** for Product Hunt, Hacker News and relevant communities, with the
   first comment and when each goes out.
6. **The kit:** fact sheet, boilerplate, founder bio, logo and screenshot links, contact.

### If it is not news

When a launch will not interest the press, Vital says so and moves the effort to launch platforms
and communities. This is the most common outcome for an early product, and it is a useful one.

### Show HN

Posting to Hacker News follows its own playbook, saved to `.vital/press-kit/show-hn.md`.

- **It qualifies first.** Show HN is for something people can try. A landing page, a waitlist or
  a routine version bump gets a plain "does not qualify" and a redirect.
- **You get a brief, not prose to paste.** Hacker News asks people not to post AI-written text,
  and the thread works when a real maker answers. You get the points, facts and cuts for the
  first comment, and write it in your own voice.
- **It plans the thread.** The first two hours of replies decide the outcome, so you get the
  hardest questions and honest answers to them.

:::caution
Asking for upvotes, coordinating votes, commenting from alternate accounts, and deleting and
reposting are against Hacker News's guidelines and get accounts and domains banned. Vital refuses
each and offers the honest alternative.
:::

### Good to know

- Quotes are drafted for you to approve and never attributed to someone who has not said them.
  It does not put persuasive statements or endorsements in the mouths of real, named public
  figures.
- User counts, partnerships and customer names in the release are the real ones.
- For enterprise it weights trade press, named customers and analysts. For a small business it
  weights launch platforms and niche newsletters.

## `analyst-relations`

For enterprise motions where buyers consult analysts. It pays back over quarters.

```text
We keep hearing our enterprise prospects mention Gartner. Can you help us start getting on the analysts' radar?
```

```text
We're a cloud-security posture management (CSPM) vendor competing in a crowded market and we want to compete for a position in the next Gartner Magic Quadrant for Cloud-Native Application Protection Platforms. Build the AR program including ranked-evaluation prep, and coordinate it with our press effort.
```

### What you get

| Part | Contents |
| --- | --- |
| Objective | Getting on the radar, inclusion in a landscape report, a ranked-report position, or validation for the sales cycle |
| Analyst map | A short list of the analysts your buyers read: firm, coverage, recent reports, point of view. Cited |
| Narrative | The market shift and where the category is going. A thesis with evidence, not product claims |
| Briefing kit | Deck outline, a pre-read and a leave-behind |
| Engagement plan | Briefing, inquiry, updates, cadence, and who presents |
| Ranked-evaluation prep | The criteria, an honest assessment against each, references, survey and demo responses |
| Metrics | Briefings held, sentiment, mentions, prospect inquiries that cite an analyst |

### Good to know

- Inclusion in a ranked report often takes more than a year of relationship. The plan says so.
- If you are not ready for a ranked evaluation, it says that too. A premature push wastes the
  relationship.
- It will not write "Recognized by Gartner" for having completed a vendor survey.
- The briefing deck is built through the `pptx` skill when the host has it, and as slide-by-slide
  Markdown otherwise.
