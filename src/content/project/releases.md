---
title: Releases and support
description: Where Vital's releases and changelog are published, how to update, where to report a problem, and how to contribute.
---

## Releases

Releases and the changelog are on
[GitHub Releases](https://github.com/blakebauman/vital/releases). Each release has a
`vital.plugin` file attached, for uploading to claude.ai or the desktop app.

To update an installed copy, see [Install](/start/install/#update).

## Support

Report bugs and ask questions in
[GitHub Issues](https://github.com/blakebauman/vital/issues).

## Contributing

Vital is MIT licensed. A new agent is one file in `plugins/vital/agents/`; a new workflow is one
folder in `plugins/vital/skills/`. The rules a change must follow, and the validator that enforces
them, are in
[CONTRIBUTING.md](https://github.com/blakebauman/vital/blob/main/CONTRIBUTING.md).

Every skill has at least four evaluation cases. The first three cover ordinary requests. Case 4
tests when the skill should push back or refuse. How they are written and run is in
[Evaluating Vital's skills](https://github.com/blakebauman/vital/blob/main/docs/evaluating-skills.md).

## This site

The source of these docs is
[`blakebauman/vital-docs`](https://github.com/blakebauman/vital-docs). Each page has an edit link
at the bottom.
