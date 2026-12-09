---
title: Your first engagement
description: Start an engagement with /vital:launch, see what Vital asks and writes, and check on it later with /vital:status.
---

This page uses the Claude Code names. In Codex, type `$vital:launch` where it says
`/vital:launch`.

## 1. Start in your project

Open a session in the project for the product you are launching. Vital saves its work to a
`.vital/` directory at that project's root, so the directory you start in matters.

## 2. Run launch

Say what you are launching. The more of the product, the buyer, the price and the timeline you
give, the less Vital has to ask. See [Asking for work](/start/asking/).

```
/vital:launch Tallyho — a $29/month Shopify app that auto-tags orders by fulfilment risk; solo founder, launching in 6 weeks
```

Tallyho is a sample product, not a real app.

Vital then does the following, in order:

1. **Reads the workspace.** If `.vital/INDEX.md` exists, it reports what is already there and does
   not redo it.
2. **Runs intake.** It establishes the product, the ideal customer, the
   [segment](/guides/segments/), what "launch" means for you, the timeline and how much effort you
   want to spend. It asks only what it cannot infer.
3. **Names the sequence.** You see the plan before any work starts. It includes only the
   specialists the launch needs: for the example above, a self-serve sequence with no sales
   playbook and no partner program.
4. **Runs each phase** with the skill that owns it. See
   [How an engagement runs](/guides/engagement/).
5. **Synthesizes** one launch plan with a timeline, owners and next actions, saved to `.vital/`.

It ends with one concrete next step and who owns it.

## 3. Or ask for one thing

You do not have to run a whole engagement. A narrow request goes straight to the skill:

| You ask | What runs | Saved to |
| --- | --- | --- |
| "Who is this for and how do I position it against Debezium?" | `positioning` and `competitive-teardown` | `.vital/positioning.md`, `.vital/competitive.md` |
| "A bank sent us a 300-question security questionnaire" | The `sales` agent runs `rfp-response`, and the engineering advisor checks every security claim | `.vital/rfp-answer-bank.md` |
| "We launch in three weeks. What should we track?" | The `analytics` agent runs `measurement` | `.vital/measurement.md` |

Each [discipline page](/disciplines/strategy/) has more example requests.

A skill that depends on positioning checks that it exists first. If it does not, the skill either
produces it or states the assumption it is working from.

## 4. Check where you are

```
/vital:status
```

This is read-only. It reports what is in `.vital/`, what has gone stale since positioning last
changed, which phases your launch still needs, and the next step. See
[Entry points](/reference/entry-points/#vitalstatus).

## 5. Before you launch

```
/vital:readiness
```

The engineering advisor grades launch-readiness risks by severity and gives a verdict on every
technical claim in your launch copy: defensible, soften or cut. It writes
`.vital/engineering-review.md`, updates the index, and changes nothing else. See
[Entry points](/reference/entry-points/#vitalreadiness).

## Keep the workspace with the project

`.vital/` holds ordinary files: Markdown, plus the HTML and JSON the design work produces. Vital
finds earlier work only through this directory, so keep it with the project.
