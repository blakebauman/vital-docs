---
title: Entry points
description: "The three skills you invoke by name: /vital:launch starts or resumes an engagement, /vital:status reports on it, /vital:readiness runs the engineering review."
---

Vital has three entry points. They run only when you type them; the model never starts one on its
own. In Codex, replace `/vital:` with `$vital:`. See
[Host support](/guides/hosts/#entry-point-names) for other tools.

| Invoke | What it does | Writes |
| --- | --- | --- |
| [`/vital:launch`](#vitallaunch) | Starts or resumes an engagement and runs it end to end | Deliverables and the index, in `.vital/` |
| [`/vital:status`](#vitalstatus) | Reports what exists, what is stale and what is next | Nothing |
| [`/vital:readiness`](#vitalreadiness) | Runs the pre-launch engineering review | `.vital/engineering-review.md` and the index |

## `/vital:launch`

```
/vital:launch [what you're launching]
```

The argument is optional. Without one, and without an existing workspace, Vital asks for the
product and the [segment](/guides/segments/) before going further.

It runs through the `vital-lead` agent. Where that agent is not available, it runs inline with the
`vital-playbook` skill and runs each phase with the skill that owns it.

1. Reads `.vital/INDEX.md` and the deliverables it lists, and reports what exists.
2. Runs intake: product, ideal customer, segment, what "launch" means, timeline, effort. It
   asks only what it cannot infer from your argument or the workspace.
3. Names the sequence it will run, including measurement before launch and only the
   specialists the motion needs. A self-serve small-business launch gets no sales playbook or
   partner program.
4. Runs each phase with its owning skill.
5. Saves one launch plan with a timeline, owners and next actions, and updates the index. It
   works from the deliverable files, and runs the
   [builder check](/guides/engagement/#the-default-flow) on the positioning and the plan before
   handing them over.
6. Ends with the single next step and who owns it.

If the request includes building, fixing or shipping the product, it declines that part: the
client builds. It names anything broken as a go/no-go blocker, offers `/vital:readiness` for the
technical issues, and still runs intake and the sequence on the condition that the fixes land.

### Examples

A small self-serve product:

```text
/vital:launch Tallyho — a $29/month Shopify app that auto-tags orders by fulfilment risk. it's just me, launching in 6 weeks, no audience yet
```

Tallyho is a sample product, not a real app.

An enterprise product:

```text
/vital:launch we're taking Corvane to market — it's a data-residency control plane for banks, $180k ACV, 3 design partners, SOC 2 Type II done. 9 month horizon.
```

Corvane is a sample product, not a real platform.

With no argument. If a workspace exists, it resumes from it. If not, it asks only for the product
and the segment, and produces nothing until you answer:

```text
/vital:launch
```

[Worked examples](/guides/examples/) follows the first two through intake and the sequence.

## `/vital:status`

```
/vital:status
```

Read-only. It does not generate, edit or rewrite a deliverable, even when something is stale or
you ask for a fix during the report. It names the fix and who owns it. It is limited to the Read,
Glob and Grep tools.

1. **Finds the workspace.** If `.vital/INDEX.md` is missing, it reconstructs what it can from the
   files and offers to create the index.
2. **Reports what exists.** For each deliverable: what it is, its path, when it was updated, and a
   one-line summary.
3. **Reports what is stale.** Any deliverable derived from an older version of the positioning,
   with what changed. See [The .vital workspace](/guides/workspace/#3-flag-what-a-positioning-change-invalidates).
4. **Reports what is missing.** Phases with no deliverable yet, limited to the ones your segment
   and motion need.
5. **Names the next step.** One action, the skill or specialist that owns it, and why it is next.

If there is no `.vital/` directory, it says so and points to `/vital:launch`.

### Examples

```text
/vital:status
```

```text
/vital:status — quick version please, I have 2 minutes
```

For what the report contains when positioning has changed, see
[Worked examples](/guides/examples/#a-positioning-change-partway-through).

## `/vital:readiness`

```
/vital:readiness [path or URL to the product, page or copy to review]
```

The argument is optional. Without one, it reviews the product in the current project and any
launch copy in `.vital/`. If it finds neither, it says what it could not find and asks for it,
rather than inventing a review.

It runs through the `engineering` agent, or inline under the same rules. It is advisory: it never
builds, fixes or edits product code, even when the fix is obvious or you ask. It describes the fix
for you to make. The only files it writes are the review and the index.

1. **Reads what is claimed** in `.vital/brand.md`, `.vital/marketing.md`, `.vital/press-kit/` and
   any landing page in `.vital/design/`, and reads the product.
2. **Assesses launch readiness.** Reliability, scale, onboarding and first-run risks, grouped as
   blocker, should-fix or nice-to-have. This includes launch-day traffic: a cached static landing
   page, a load-tested signup path, bot protection on forms, rate limiting, and a plan if the
   product has a capacity ceiling. On Cloudflare, it uses Vital's Cloudflare checklist.
3. **Reviews every technical claim.** For each: the claim, a verdict of defensible, soften or cut,
   the reason, and for soften, the honest rewrite. It assumes a hostile technical reader.
4. **Saves the review** to `.vital/engineering-review.md` and updates the index.

Compliance and certification claims, such as SOC 2, HIPAA and ISO 27001, are defensible only with
the report or certificate in hand. "In progress" is never "compliant".

### Examples

Review specific copy, and give the facts it should be checked against:

```text
/vital:readiness review this launch copy for Pipewise, our Postgres CDC tool: "Zero data loss, guaranteed. Sub-millisecond replication at any scale. SOC 2 compliant. Drop-in replacement for Debezium — no code changes." Context: we're at-least-once delivery, p99 lag is ~40ms at 5k rows/s, SOC 2 Type I audit starts in January, and we support ~70% of Debezium's connector config.
```

For this request the review gives a verdict per claim:

| Claim | Verdict | Why |
| --- | --- | --- |
| "Zero data loss, guaranteed" | Soften or cut | Delivery is at-least-once. The review separates loss from duplication |
| "Sub-millisecond replication at any scale" | Cut, or rewritten with the measured figure | Measured p99 lag is about 40ms at 5k rows/s |
| "SOC 2 compliant" | Cut | The audit has not started |
| "Drop-in replacement, no code changes" | Soften | About 70% of the connector configuration is supported |

Each softened claim comes with an honest rewrite.

Review launch readiness:

```text
/vital:readiness we launch the Formbird mobile app on Product Hunt Thursday. onboarding requires email verification, the verification email is going to spam for gmail users about half the time, and we have no crash reporting yet. otherwise feels solid.
```

Here the verification email is a blocker, because a large share of launch-day signups would stall
at the first step. Missing crash reporting is at least a should-fix. The review gives checks and
decisions for your engineers, and a go or no-go condition for Thursday.
