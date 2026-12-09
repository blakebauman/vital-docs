---
title: What Vital runs and what it does not do
description: Vital is Markdown and one read-only hook. It bundles no MCP servers, collects no data, does not build your product, and gives no legal or financial advice.
---

## What runs on your machine

Vital is instructions, not software. Agents and skills are Markdown that the model reads.

The only thing Vital executes is one `SessionStart` hook, `hooks/vital-index.sh`. It is a shell
script that:

- checks for a `.vital/` directory in your project and exits if there is none;
- prints `.vital/INDEX.md` into the session, or a list of the Markdown files under `.vital/` when
  the index is missing;
- reads only that directory, writes nothing, reads no environment variables and makes no network
  calls.

You can read it in the repository:
[`plugins/vital/hooks/vital-index.sh`](https://github.com/blakebauman/vital/blob/main/plugins/vital/hooks/vital-index.sh).

## Network access

Vital bundles no MCP servers. Installing it adds no network endpoints to your session. Any
connector is one you add yourself; see [Connectors and companions](/guides/connectors/).

The research skills use the model's own web search and fetch tools when you run them. The
[skills reference](/reference/skills/#pre-approved-tools) lists which skills pre-approve those
tools.

## Data

Vital collects no data. Nothing is logged, nothing is stored outside your project's `.vital/`
directory, and nothing is sent anywhere by Vital.

## Vital does not build the product

Building, shipping and delivering the product are yours. Vital takes it from finished to launched.

The `engineering` agent is advisory. It reviews launch readiness and checks technical claims. It
has no Edit or Bash tool. It saves the review to `.vital/engineering-review.md` and updates
`.vital/INDEX.md`. See
[`/vital:readiness`](/reference/entry-points/#vitalreadiness).

## Capital is advisory

The capital work covers incorporation, fundraising, bootstrapping and the pitch deck. Vital
provides information, frameworks, benchmarks and drafts. It is **not legal, tax, financial or
investment advice**.

- Binding decisions about entity, equity, securities and taxes belong with a qualified startup
  attorney and CPA.
- Fundraising is subject to securities law.

## Vital does not act for you

Vital never files, signs, transacts or sends anything on your behalf. Every capital deliverable is
a draft for you and your advisers to review. The same holds for partner agreements and for the
privacy side of tracking plans.
