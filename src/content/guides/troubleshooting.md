---
title: Troubleshooting
description: What to check when Vital's agents or entry points do not appear, a skill does not start, earlier work is not found, or a deliverable looks out of date.
---

## The agents are not there

Agents load only in Claude Code and Cowork. In claude.ai chat, Codex, Cursor and Gemini CLI you
get the skills, and `launch` and `readiness` run inline. This is expected. See
[Host support](/guides/hosts/).

In Claude Code, check that the plugin is installed and enabled:

```
/plugin
```

After an install or update, run `/reload-plugins` or restart the session.

## `/vital:launch` is not recognised

| Host | Type |
| --- | --- |
| Claude Code, Cowork, claude.ai | `/vital:launch` |
| Codex CLI | `$vital:launch` |
| Skills copied in by hand | `/launch` |

The `/vital:` prefix exists only when Vital is installed as a plugin.

## A skill does not start on its own

Skills start when a request matches what they are for. If a request is too general, the wrong
skill or none may start. Name the skill:

```text
Use the competitive-teardown skill on Notion, Confluence and Coda.
```

The three entry points never start on their own. That is by design; type them.

## Vital asked questions instead of producing something

It asks when it cannot tell what the product is, or when the request leaves out what cannot be
inferred. Give the product, the buyer, the price and the timeline in the request. See
[Asking for work](/start/asking/).

## Vital did not find earlier work

Vital finds earlier deliverables only through the `.vital/` directory in the project where the
session started.

- Start the session in the project root, the directory that contains `.vital/`.
- Check that `.vital/INDEX.md` exists. If it is missing, `/vital:status` rebuilds a picture from
  the files and offers to create it.
- Outside Claude Code, Cowork and Codex there is no session-start hook. The skills still read the
  workspace themselves when they run.

## A deliverable contradicts the positioning

It was probably written before positioning changed. Run:

```
/vital:status
```

It lists every deliverable derived from an older positioning and what changed. Then ask for the
refresh you want. See
[The .vital workspace](/guides/workspace/#3-flag-what-a-positioning-change-invalidates).

## The index has a date of `unknown`

Vital writes `unknown` when it cannot determine the current date, instead of guessing. Correct
the row by hand or tell Vital the date.

## I got Markdown instead of a spreadsheet or slides

Spreadsheets and slide files depend on the host having the `xlsx` and `pptx` skills. Without
them you get the same content as Markdown. See
[Host skills](/guides/connectors/#host-skills).

## A prototype or brief is full of `[OPEN]` markers

Those are facts Vital does not have: customer names, numbers, certifications, prices. Supply them
and ask for the brief to be updated. The open-items list at the end of each brief says who is
likely to have each one. See [Site design](/disciplines/site-design/#the-open-marker).

## Vital will not proceed to the next design stage

Wireframes and prototypes build on an approved brief, and prototypes on an approved brand record.
Approve the earlier stage, or tell Vital explicitly to proceed from the draft.

## Vital refused a request

See [When Vital pushes back](/guides/pushback/). The refusal should come with the reason and an
alternative.

## Permission prompts on every step

In Claude Code, the research and production skills pre-approve the tools they need. Other hosts
ask in their usual way. See [Host support](/guides/hosts/#permission-prompts).

## Something else

Report it in [GitHub Issues](https://github.com/blakebauman/vital/issues), with the host, the
Vital version and the request you made.
