# Working on the Vital docs

This repository is the source of vital.rocks. See the [README](README.md) for how to run and
deploy it.

## Rules

- Content is the Vital plugin's documented behaviour. Do not describe an agent, skill, entry
  point, path or default that the plugin in
  [blakebauman/vital](https://github.com/blakebauman/vital) (`plugins/vital/`) does not have.
- The counts (13 agents, 29 skills), the agent and skill tables under `src/content/reference/`,
  and the path table in `src/content/guides/workspace.md` follow the plugin's README and the
  `vital-playbook` skill. When those change, update the pages in the same way.
- Keep the capital boundary wherever capital is described: advisory only, not legal, tax,
  financial or investment advice.
- Every new page is listed in the `sidebar` in `astro.config.mjs`, or it is not reachable.
- Internal links use the site path with a trailing slash, such as `/reference/skills/#design`.
  `pnpm build` fails on a link or anchor that does not resolve.
- Colours come from `src/styles/theme.css`. Edit tokens there, not in components.
- No secrets, account IDs or tokens in any committed file.

## Checks

Run all of these before handing work back:

```sh
pnpm format
pnpm check-types
pnpm build
```

New dependencies must have been published for three days (`minimumReleaseAge`).
