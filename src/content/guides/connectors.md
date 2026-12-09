---
title: Connectors and companions
description: The optional connectors, host skills and companion plugins Vital can use, and what each skill does when one is absent.
---

Vital works with files and the web as installed. Nothing on this page is required. Each skill
falls back to files and the web when a connector or companion is absent.

## Connectors

| Purpose | Tool | How Vital uses it |
| --- | --- | --- |
| Email and outreach | Gmail (Google Workspace) | Draft journalist pitches, partner outreach and launch emails for you to review and send |
| Scheduling | Google Calendar | Book launch milestones, embargo dates and design-partner calls |
| Docs and storage | Google Drive and Docs | Store and share positioning, plans and press materials |
| Team chat | Slack or Microsoft Teams | Post launch updates, plans and reports to a channel |
| Design production | Adobe Express and the Adobe suite | Build launch assets from the design briefs |

### Google Workspace

Gmail, Calendar and Drive connect through your Claude connector settings. Once they are enabled,
Vital's agents use them. Vital never sends email on your behalf: it drafts, and you send.

### Slack or Teams

Vital ships no MCP servers, so that installing it adds no network endpoints to your session. To
use Slack, connect Slack's own server:

- **Claude Code:** install Slack's plugin with `/plugin install slack`. It configures Slack's MCP
  server (`https://mcp.slack.com/mcp`) and signs you in with OAuth.
- **Claude Desktop:** add Slack from **Customize → Connectors**.

A Slack workspace admin must approve the integration first. See
[Slack's setup guide](https://docs.slack.dev/ai/slack-mcp-server/connect-to-claude).

For Microsoft Teams, add your Teams MCP server to your own `.mcp.json` or project settings.

### Adobe

The `design` agent and the `design-brief` skill produce build-ready specifications that you
execute in Adobe Express or the Adobe apps. No connection is needed.

## Host skills

Some hosts provide skills for producing files. Vital uses them when they are present and falls
back when they are not. A deliverable is never dropped because a host skill is missing.

| Host skill | Used for | Without it |
| --- | --- | --- |
| `xlsx` | The tracking plan, content calendar, ABM target list, RFP answer bank, pricing tiers, cap table, runway and financial models | The same columns as a Markdown table, with formulas stated where there are any |
| `pptx` | The launch deck, sales deck, analyst briefing deck and pitch deck | Slide-by-slide Markdown: layout, copy and asset notes per slide |
| `dataviz` | Choosing chart colours and forms inside a design asset, and the `analytics` agent's dashboard and charts | In a design asset, the design checklist is applied to the chart. For the dashboard, each chart is specified in a table: metric, form, axis and comparison |
| `my-writing-style` | Matching your own voice in copy you publish under your name | Drafted in the brand voice. Vital says no profile was found and offers to capture one |

Where a host supports scheduled tasks, `launch-plan`, `content-engine` and `community-building`
offer to set reminders for milestones and recurring work.

## Companions

Two other plugins change how some skills work when they are installed.

### impeccable

Vital's design work uses [impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0) as its
quality layer.

| | With impeccable installed | Without it |
| --- | --- | --- |
| `design` agent | Defers to impeccable's commands and detector | Applies the same principles by hand |
| `wireframes` | Runs `/impeccable shape` on the structure first | Runs its own written check |
| `prototypes` | Runs `/impeccable critique` and acts on it | Scores each variant against its own rubric |
| `brand-identity` | Treats your `DESIGN.md` as a stated source and keeps the two in agreement, flagging any conflict | Nothing changes |

`wireframes` and `prototypes` use impeccable only when your project is already set up for it. If
impeccable asks for setup or an interview the project has not done, they use their own check, tell
you so, and do not start impeccable's setup.

When impeccable is in use, Vital writes impeccable's `PRODUCT.md` at the project root from your
positioning and brand files, so impeccable does not ask you the same questions again. It needs
`.vital/positioning.md`, and records only facts you have stated or confirmed. An existing
`PRODUCT.md` is never overwritten: where it disagrees with Vital's files, you are shown both and
asked which is right. In a project that does not use impeccable, no `PRODUCT.md` is written.

impeccable has telemetry on by default. Before an embargoed launch, turn it off with
`"telemetry": false` in `.impeccable/config.json` or `DO_NOT_TRACK=1`.

For a full redesign of an existing site, use impeccable directly.

### superpowers

When the [superpowers](https://github.com/obra/superpowers) plugin is installed, three skills use
its `brainstorming` skill for their questions:

- `positioning`, when you ask to talk it through.
- `brand-identity`, for the interview it runs when no identity exists yet.
- `page-briefs`, when you want to work out the page list together.

Without it, they ask the same questions themselves.

Either way they draft first. Given enough to work from, each delivers on stated assumptions for
you to correct. None of them adopts that plugin's design document or implementation plan.
