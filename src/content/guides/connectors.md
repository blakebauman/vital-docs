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
use Slack, add the server to your own `.mcp.json` or project settings:

```json
{ "mcpServers": { "slack": { "type": "http", "url": "https://slack.mcp.claude.com/mcp" } } }
```

For Microsoft Teams, point the same entry at your Teams MCP server.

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
| `dataviz` | Choosing chart colours and forms inside a design asset | The design checklist is applied to the chart |
| `my-writing-style` | Matching your own voice in copy you publish under your name | Drafted in the brand voice, and Vital says no profile was found |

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
| `wireframes` | Defers to `/impeccable shape` | Runs its own written check |
| `prototypes` | Defers to `/impeccable critique` | Runs its own written check |

For a full redesign of an existing site, use impeccable directly.

### superpowers

When the [superpowers](https://github.com/obra/superpowers) plugin is installed, `positioning`,
`brand-identity` and `page-briefs` use its `brainstorming` skill when you ask to talk a decision
through. Without it, they ask the same questions themselves.

Either way they draft first. Given enough to work from, each delivers on stated assumptions for
you to correct. None of them adopts that plugin's design document or implementation plan.
