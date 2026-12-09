---
title: Host support
description: Which parts of Vital load in Claude Code, Cowork, claude.ai, Codex and other agents, and how the entry points behave where agents are not available.
---

Vital has three kinds of component. Not every tool loads all of them.

| Host | Skills | Entry points | Agents | Session-start hook |
| --- | --- | --- | --- | --- |
| Claude Code | Yes | `/vital:launch` and the others | Yes | Yes |
| Cowork | Yes | Yes | Yes | Yes |
| claude.ai chat | Yes | Yes, run inline | No | No |
| Codex CLI | Yes | `$vital:launch` and the others, run inline | No | Yes, after you review and trust it |
| Cursor, Gemini CLI and others | Yes | By name | No | No |

## Without agents

Agents are subagent definitions that Claude Code and Cowork read. Other hosts ignore them.

- You still get all 29 skills.
- The lead's orchestration becomes manual. Invoke `vital-playbook` and name the discipline you
  want.
- `launch` and `readiness` run inline under the same rules they follow through the `vital-lead`
  and `engineering` agents. `status` never needed an agent.

## Entry-point names

The `/vital:` prefix is the Claude Code plugin namespace. Codex uses `$vital:`. In a host that
does not use the plugin namespace, such as one where you copied the skills in by hand, invoke them
by name: `/launch`, `/status`, `/readiness`.

The entry points are marked so the model never starts them itself. A host that ignores that
setting may start one on its own; invoked either way, they do the same work.

## Permission prompts

In Claude Code, the research skills pre-approve web search and fetch, and the production skills
pre-approve reading and writing files, so those turns do not stop to ask. The
[skills reference](/reference/skills/) lists which. In other hosts the skills work the same and
the tool asks for permission the way it normally does.

## Connectors and host skills

MCP connectors are set up per tool and are opt-in. File-producing skills such as `xlsx` and `pptx`
depend on the host, and Vital falls back to Markdown without them. See
[Connectors and companions](/guides/connectors/#host-skills).

If something does not load, see [Troubleshooting](/guides/troubleshooting/).
