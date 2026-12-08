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
2. Runs intake: product, ideal customer, segment, what "launch" means, timeline, effort.
3. Names the sequence it will run, including measurement before launch.
4. Runs each phase with its owning skill.
5. Saves one launch plan with a timeline, owners and next actions, and updates the index.

If the request is really to build, fix or ship the product, it says so and offers
`/vital:readiness` instead.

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

## `/vital:readiness`

```
/vital:readiness [path or URL to the product, page or copy to review]
```

The argument is optional. Without one, it reviews the product in the current project and any
launch copy in `.vital/`.

It runs through the `engineering` agent, or inline under the same rules. It is advisory: it never
builds, fixes or edits product code, even when the fix is obvious or you ask. It describes the fix
for you to make. The only file it writes is the review.

1. **Reads what is claimed** in `.vital/brand.md`, `.vital/marketing.md`, `.vital/press-kit/` and
   any landing page in `.vital/design/`, and reads the product.
2. **Assesses launch readiness.** Reliability, scale, onboarding and first-run risks, grouped as
   blocker, should-fix or nice-to-have. This includes launch-day traffic: a cached static landing
   page, a load-tested signup path, bot protection on forms, rate limiting, and a plan if the
   product has a capacity ceiling.
3. **Reviews every technical claim.** For each: the claim, a verdict of defensible, soften or cut,
   the reason, and for soften, the honest rewrite. It assumes a hostile technical reader.
4. **Saves the review** to `.vital/engineering-review.md` and updates the index.

Compliance and certification claims, such as SOC 2, HIPAA and ISO 27001, are defensible only with
the report or certificate in hand. "In progress" is never "compliant".
