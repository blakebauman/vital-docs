# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Technical founders and product builders who work in an AI coding agent (Claude Code, Cowork,
claude.ai, Codex) and need to take a product to market without a go-to-market team. They come to
vital.rocks to decide whether to install Vital, to install it, and then to look things up while
they use it: which agent or skill does what, where a deliverable is saved, and what Vital will not
do.

## Product Purpose

vital.rocks is the documentation for Vital, a plugin that adds a go-to-market agency to an AI
coding agent: a lead orchestrator (`vital-lead`), 12 specialist agents and 29 skills covering
company formation through launch. The site explains what Vital does and how to use it.

Success means:

- **Install and first run.** A visitor gets from the home page to a working `/vital:launch`
  quickly.
- **Accurate reference.** Agents, skills, entry points, workspace paths and defaults are findable
  and match the plugin in `blakebauman/vital` (`plugins/vital/`) exactly.
- **Trust in the boundaries.** Readers understand what Vital does not do: it builds no product
  code, installs only Markdown and one read-only hook, makes no network calls, collects no data,
  and its capital work is advisory only.

## Positioning

"You build the product. Vital takes it to market." Vital works as an agency, not a prompt: a lead
scopes the engagement and brings in only the specialists the launch needs; positioning is set once
and every other deliverable derives from it; deliverables are files saved under `.vital/` and
indexed against the positioning version they assumed, so stale work is flagged rather than
silently rewritten; and every skill is tested on a case where the right answer is to push back.

## Operating Context

- Readers arrive from GitHub or a link, often with their coding agent open beside the browser, and
  copy install commands and example requests straight into it.
- Content is Markdown and MDX under `src/content/`, built with Astro Starlight to static files and
  served by a Cloudflare Workers static-assets Worker at vital.rocks.
- Pages follow the plugin's README, the `vital-playbook` skill, each skill's `SKILL.md`, and the
  skills' `evals/evals.json` (example requests and the adversarial pushback case, id 4).

## Capabilities and Constraints

- Documented counts: 13 agents (a lead and 12 specialists) and 29 skills. These change only when
  the plugin changes.
- Entry points: `/vital:launch`, `/vital:status`, `/vital:readiness`.
- Segments: enterprise, mid-market, small business; set at intake and changing every discipline.
- The site must not describe any agent, skill, entry point, path or default the plugin does not
  have, and must not show sample output a skill has not been shown to produce.
- Capital is always described as advisory only: not legal, tax, financial or investment advice.
- Fonts are self-hosted; the site fetches nothing from a third party.
- Every page must be listed in the `astro.config.mjs` sidebar; internal links use trailing slashes
  and `pnpm build` fails on any that do not resolve.
- No secrets, account IDs or tokens in committed files.

## Brand Commitments

- Name: Vital. Domain: vital.rocks.
- Mark: `src/assets/mark-light.svg`, `src/assets/mark-dark.svg`; favicon `public/favicon.svg`.
- Voice: plain, direct and factual; short declarative sentences; states limits openly rather than
  overselling.

## Evidence on Hand

- The plugin repository and its README, skills, and evals are the source of every claim.
- Example requests from the skills' evals, and three worked examples (a $29 app, a $180k
  enterprise platform, a mid-engagement positioning change) in `src/content/guides/examples.md`.
- No testimonials, customer names, usage metrics or press exist. Future work must not invent any.

## Product Principles

1. **The plugin is the source of truth.** If the plugin does not do it, the site does not say it.
2. **Get people running.** The path from first visit to a working engagement stays short and
   copyable.
3. **Boundaries are a feature.** What Vital refuses and does not run is stated as plainly as what
   it does.
4. **Reference over persuasion.** The site earns trust by being accurate and findable, not by
   claims it cannot back.
