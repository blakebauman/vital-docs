---
title: Install
description: Install Vital in Claude Code, claude.ai, the desktop app, Cowork, Codex CLI, Cursor, Gemini CLI or any agent that reads the SKILL.md format.
---

Vital is a public repository, [`blakebauman/vital`](https://github.com/blakebauman/vital). It ships
13 agents, 29 skills and one hook. Which of those load depends on the tool; see
[Host support](/guides/hosts/).

## Claude Code

Install from the marketplace. This is the recommended way: it installs everything and keeps it
updatable.

```
/plugin marketplace add blakebauman/vital
/plugin install vital@vital
```

The same from a shell, without opening a session:

```sh
claude plugin marketplace add blakebauman/vital
claude plugin install vital@vital
```

The marketplace and the plugin are both named `vital`, which is why the install reference is
`vital@vital`.

### Update

```
/plugin marketplace update vital
```

Then run `/reload-plugins`, or restart the session.

### Remove

```
/plugin uninstall vital@vital
/plugin marketplace remove vital
```

### Enable it for a team or project

Commit this to the project's `.claude/settings.json`. Anyone who trusts the project gets the
marketplace registered and the plugin enabled.

```json
{
  "extraKnownMarketplaces": {
    "vital": {
      "source": { "source": "github", "repo": "blakebauman/vital" }
    }
  },
  "enabledPlugins": {
    "vital@vital": true
  }
}
```

Put it in `~/.claude/settings.json` instead to enable Vital in every project.

### Copy the files by hand

To vendor the files or edit them in place, copy them instead of using the plugin system:

```sh
git clone https://github.com/blakebauman/vital.git
cd vital

# user scope: available in every project
mkdir -p ~/.claude/agents ~/.claude/skills
cp -R plugins/vital/agents/* ~/.claude/agents/
cp -R plugins/vital/skills/* ~/.claude/skills/
```

For one project only, copy into that project's `.claude/agents` and `.claude/skills` instead.

## claude.ai, the desktop app and Cowork

Vital installs as a whole plugin, saved to your account. It then also appears in Cowork and syncs
to Claude Code as `vital@synced`.

1. Open **Customize → Plugins**.
2. Choose **Add → Add marketplace**, enter `blakebauman/vital`, then add **Vital GTM Agency**.
3. To pick up new releases, select **Check for updates** or turn on **Sync automatically**.

You can also choose **Add → Upload plugin** with the `vital.plugin` file attached to each
[GitHub release](https://github.com/blakebauman/vital/releases).

On Team and Enterprise plans, an Owner can sync the repository for the whole organization and set
Vital to *Available*, *Installed by default* or *Required*. See
[Manage plugins for your organization](https://claude.com/docs/plugins/admin).

## Codex CLI

Install from the same marketplace, then start a new session in your project.

```sh
codex plugin marketplace add blakebauman/vital
codex plugin add vital@vital
```

In Codex the entry points are `$vital:launch`, `$vital:status` and `$vital:readiness`. Codex loads
all 29 skills, and `launch` coordinates the specialist skills inline. Codex can run the bundled
session-start hook after you review and trust it.

## Cursor

Cursor reads the same `SKILL.md` format. Skills are project-scoped; there is no global skills
directory.

```sh
mkdir -p .cursor/skills
cp -R /path/to/vital/plugins/vital/skills/* .cursor/skills/
```

## Gemini CLI

Skills are discovered at session start.

```sh
# user scope
mkdir -p ~/.gemini/skills && cp -R /path/to/vital/plugins/vital/skills/* ~/.gemini/skills/

# or workspace scope
mkdir -p .gemini/skills && cp -R /path/to/vital/plugins/vital/skills/* .gemini/skills/
```

Manage them with `/skills enable` and `/skills disable`. Add `--scope workspace` for the project
copy.

## Other agents

For any other tool, copy the contents of `plugins/vital/skills/` into the directory that tool reads
skills from. To serve several tools from one clone, symlink instead of copying:

```sh
git clone https://github.com/blakebauman/vital.git ~/src/vital
ln -s ~/src/vital/plugins/vital/skills ~/.gemini/skills   # adapt the target per tool
```

`git pull` in `~/src/vital` then updates every tool at once.

## After installing

Connectors are optional and configured separately. See
[Connectors and companions](/guides/connectors/). Then run
[your first engagement](/start/first-engagement/).
