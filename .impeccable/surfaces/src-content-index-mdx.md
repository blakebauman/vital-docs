---
version: 1
slug: "src-content-index-mdx"
primary_target: "src/content/index.mdx"
related_targets: ["src/styles/brand.css","src/styles/theme.css"]
---

## Scope

Whole site at vital.rocks: the home page (splash) and the frame of every docs page (header,
sidebar, contents rail, page title, prose, tables, callouts, code, buttons, cards, pagination).
Visitor mode: Read. The home page is the docs index, so it is Read too.

## Brief

- Reader: technical founders deciding whether to install Vital, installing it, then looking things
  up while they use it. Success: install and first run, accurate reference, trust in boundaries.
- Redesign of the whole site, user-confirmed 2026-12-07 ("Redesign toward it", scope "Whole
  site"): squared controls, ruled sections, a label-chip wordmark, mono control labels, and one
  saturated colour carrying solid fills and a gridded band.
- The user's choices: Vital's teal is the brand colour ("Keep teal as brand"); fonts are free and
  self-hosted ("Free near-equivalent"): Host Grotesk and Geist Mono.
- Untouched: all copy and facts, page structure, sidebar order, Starlight navigation and search,
  the theme select (Match system default), the contents rail's current-entry behaviour.

## Direction contract

THESIS: Vital's docs read as a published protocol spec, engineered and plain. It refuses the
rounded-pill SaaS-docs look the site had (pills, soft cards, blue links on a tinted grey) for a
squared, ruled system where teal is the only colour with a job.

OWN-WORLD: White ground and near-black ink (#171b1e) in light; #111315 ground in dark. Cool
neutrals, panel #f4f6fa. One saturated teal fills primary buttons, links, the current sidebar entry
and the home band. 4px control corners, 8px panel corners, 1px hairlines, no shadows. Host Grotesk
for text; Geist Mono for code, buttons, header links and chips. Wordmark: an ink label chip, teal
pulse mark plus "Vital".

STORY: The reader sees what Vital is, copies three commands, and finds any agent, skill or path
within two clicks.

FIRST VIEWPORT: Home: chip at top left; header links on the right; the headline in the content
column, sized to fill it and never wider (user, 2026-12-08: the frame-filling headline was too
big; 2026-12-09: larger again, but inside the container), one line per sentence on wide screens and wrapped on phones, Host Grotesk 500; a muted tagline in the column below; a solid teal "Install
→", an outlined "Your first launch" and an underlined "GitHub ↗"; the install procedure as
numbered, ruled steps under "In Claude Code", one copy button per command, the launch line a
template with Tallyho as the example (user, 2026-12-09, after the code-block critique). Docs: sidebar groups in ink with muted entries, the current one on a pale teal fill; a 64px
display title (40px on phones); contents rail at the right. Large type wherever it is not data
(user, 2026-12-07: "extra large type, type fills view", "where data does not need to be"); tables,
code and the reading column stay at reading size.

FORM: Pinned direction, seed: none (pinned) — "Redesign toward it", "Whole
site", "Keep teal as brand", "Free near-equivalent". Signature: the teal band with a subdivided
grid-line pattern on the home page, holding "Where to go".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the
verdict, DESIGN.md, and every shipping raster carrying its provenance
