// Fills in "Last updated" for a build. Starlight reads every page's newest commit date in one git
// call, but only under src/content/docs/, and this site's pages live in src/content/ (see
// content.config.ts), so a build found no dates and dropped the line. The dev server asks git per
// file and was never affected. This runs the same one-call lookup over src/content/ and sets the
// date wherever Starlight left it unset. A page with `lastUpdated: false` stays without one.
//
// The dates are only as deep as the checkout: a shallow clone gives every page the date of its
// newest commit, so the deploy workflow fetches the full history.

import { spawnSync } from 'node:child_process';
import { relative, resolve } from 'node:path';
import { defineRouteMiddleware, type StarlightRouteData } from '@astrojs/starlight/route-data';

let dates: Map<string, Date> | undefined;

/** Each file's newest commit date under src/content/, keyed by its path from the project root. */
function commitDates(): Map<string, Date> {
  if (dates) return dates;
  dates = new Map();
  const root = process.cwd();
  const top = spawnSync('git', ['rev-parse', '--show-toplevel'], { cwd: root, encoding: 'utf-8' });
  if (top.status !== 0) return dates;
  const repo = top.stdout.trim();
  const log = spawnSync(
    'git',
    ['log', '--format=t:%ct', '--name-only', '-z', '--', resolve(root, 'src/content')],
    { cwd: repo, encoding: 'utf-8', maxBuffer: 16 * 1024 * 1024 },
  );
  if (log.status !== 0) return dates;
  // The log runs newest first, so the first date seen for a file is its newest.
  let current = 0;
  for (const raw of log.stdout.split('\0')) {
    const entry = raw.replace(/^\n/, '');
    if (!entry) continue;
    if (/^t:\d+$/.test(entry)) {
      current = Number(entry.slice(2)) * 1000;
      continue;
    }
    const file = relative(root, resolve(repo, entry)).replaceAll('\\', '/');
    if (!dates.has(file)) dates.set(file, new Date(current));
  }
  return dates;
}

export const onRequest = defineRouteMiddleware((context) => {
  // Starlight types `starlightRoute` on locals in a declaration it does not export for import.
  const route = (context.locals as { starlightRoute: StarlightRouteData }).starlightRoute;
  if (route.lastUpdated || route.entry.data.lastUpdated === false) return;
  const date = commitDates().get(route.entry.filePath);
  if (date) route.lastUpdated = date;
});
