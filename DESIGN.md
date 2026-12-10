---
name: Vital docs
description: The documentation site for Vital at vital.rocks, set as a squared, ruled spec with one teal.
colors:
  background: "oklch(1 0 0)"
  ink: "oklch(0.215 0.008 230)"
  panel: "oklch(0.973 0.005 265)"
  muted: "oklch(0.966 0.005 265)"
  muted-ink: "oklch(0.5 0.012 255)"
  hairline: "oklch(0.915 0.006 255)"
  rule: "oklch(0.83 0.006 255)"
  teal: "oklch(0.52 0.11 185)"
  teal-ink: "oklch(0.45 0.095 186)"
  teal-soft: "oklch(0.962 0.024 185)"
  teal-mark: "oklch(0.8 0.13 182)"
  band: "oklch(0.49 0.1 186)"
  band-muted: "oklch(0.95 0.02 185)"
  band-line: "oklch(1 0 0 / 16%)"
  status-ok: "oklch(0.455 0.105 152)"
  status-wait: "oklch(0.49 0.115 62)"
  status-bad: "oklch(0.5 0.185 28)"
  status-note: "oklch(0.47 0.105 245)"
typography:
  display-hero:
    fontFamily: "Host Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "calc(100cqi / 9.85)"
    fontWeight: 500
    lineHeight: 0.96
    letterSpacing: "-0.04em"
  display:
    fontFamily: "Host Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 1.6rem + 3.6vw, 4.5rem)"
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Host Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.55rem + 3vw, 4rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Host Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title-sm:
    fontFamily: "Host Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Host Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.05rem + 0.35vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Host Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
    fontFeature: "ss01"
  label:
    fontFamily: "Geist Mono Variable, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.25
  label-sm:
    fontFamily: "Geist Mono Variable, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
  code:
    fontFamily: "Geist Mono Variable, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.8125rem"
rounded:
  control: "4px"
  panel: "8px"
spacing:
  control-y: "0.5rem"
  control-x: "1rem"
  row: "1.25rem"
  after-rule: "1.5rem"
  section: "3.5rem"
  section-home: "4.5rem"
  band-y: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.background}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0.5rem 1rem"
    height: "2.5rem"
  button-primary-hover:
    backgroundColor: "color-mix(in oklch, oklch(0.52 0.11 185) 86%, oklch(0.215 0.008 230))"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0.5rem 1rem"
    height: "2.5rem"
  button-minimal:
    textColor: "{colors.teal-ink}"
    typography: "{typography.label}"
    padding: "0.5rem 0.25rem 0.5rem 0"
  wordmark-chip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.background}"
    rounded: "{rounded.control}"
    padding: "0 0.75rem 0 0.625rem"
    height: "2.125rem"
  search-field:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.muted-ink}"
    rounded: "{rounded.control}"
    height: "2.125rem"
  sidebar-entry-current:
    backgroundColor: "{colors.teal-soft}"
    textColor: "{colors.teal-ink}"
    rounded: "{rounded.control}"
  link-card:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
  band-card:
    backgroundColor: "{colors.band}"
    textColor: "{colors.background}"
    rounded: "{rounded.control}"
  inline-code:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.125em 0.375em"
  table-head:
    textColor: "{colors.muted-ink}"
    typography: "{typography.label-sm}"
    padding: "0.625rem 0.75rem"
---

# Design System: Vital docs

## Overview

**Creative North Star: "The Ruled Spec"**

The name is derived from the shipped system, not chosen by the user. The user chose "Engineered" as the feel, Vital's teal as the one brand colour, and free self-hosted faces: Host Grotesk and Geist Mono.

Vital's docs read like a published protocol specification: white ground, near-black ink, 1px rules, squared controls, and one teal that does a fixed set of jobs. Depth comes from rules and fills, not from shadow. Every section opens on a rule. Type is very large wherever it is not data: the home headline fills the content column, page titles and home section openers are display size. Tables, code and the reading column stay at reading size. Controls, code, table column heads, pagination labels and page metadata are set in mono, so whatever you can press or copy reads as an instrument label.

The system rejects the rounded-pill SaaS-docs look the site had before: pills, soft shadowed cards, blue links on a tinted grey.

**Key Characteristics:**
- One teal with fixed jobs. Everything else is ink, neutral, or a status colour.
- 4px corners on controls, 8px on panels, 1px hairlines, no visible shadows.
- Host Grotesk for text, Geist Mono for controls and data labels.
- Display type wherever there is no data; reading size wherever there is.
- Sections open on a full-width rule.
- Light and dark are both first-class; dark is a full token set, not an inversion filter.

## Colors

Cool, near-colourless neutrals with a single saturated teal and four muted status hues. Every value lives in `src/styles/theme.css` as OKLCH. The frontmatter holds the light values. Dark values are listed in the sidecar and summarised below.

### Primary
- **Vital Teal** (`teal`): solid fill of primary buttons, the focus ring, the text caret, the selection tint (24% teal), and the contents-rail stroke for the current entry. In dark it lightens to the bright teal (oklch 0.8 0.13 182) and button labels turn ink.
- **Deep Teal Ink** (`teal-ink`): link text and the current sidebar entry's text in light. Darker than Vital Teal so body links pass AA on white. In dark it is oklch(0.86 0.1 182).
- **Pale Teal Wash** (`teal-soft`): the fill behind the current sidebar entry. In dark, a deep teal (oklch 0.28 0.045 186).
- **Pulse Teal** (`teal-mark`): the pulse mark inside the wordmark chip. Light ships the bright teal on the ink chip; dark ships the bright teal on the outlined chip.
- **Band Teal** (`band`): the full-bleed band on the home page. White text, `band-muted` descriptions, and the grid ruled in `band-line` (white at 16%, 13% in dark). Darker in dark mode (oklch 0.38 0.075 186).

### Neutral
- **Paper White** (`background`): page ground, header, sidebar, cards. In dark it is near-black (oklch 0.175 0.004 230).
- **Ink** (`ink`): headings, strong text, the wordmark chip's fill in light, and the hover border of cards and outlined buttons. In dark it is a cool near-white (oklch 0.945 0.008 240).
- **Panel Grey** (`panel`): code blocks, inline code, and terminal frames.
- **Field Grey** (`muted`): the search box and the phone menu button.
- **Muted Ink** (`muted-ink`): ledes, taglines, sidebar entries, contents entries, table column heads, list markers, card descriptions.
- **Hairline** (`hairline`): borders of cards, fields, code, table rows.
- **Rule** (`rule`): the heavier line that opens a section, sits under table heads, and outlines the secondary button.

### Status
- **Ok** (`status-ok`), **Wait** (`status-wait`), **Bad** (`status-bad`), **Note** (`status-note`): only in callouts (tip, caution, danger) and Starlight's status slots. Note (blue) backs Starlight's blue and purple slots; the note callout itself is ink.

### Named Rules
**The Fixed Jobs Rule.** Teal does four jobs: primary buttons, links, where you are (the current sidebar entry, the contents-rail stroke, the focus ring, the caret, the selection tint) and the home band. Any other coloured element must be a status. A new teal element needs to be one of those jobs.

**The Token Source Rule.** Colours come from `src/styles/theme.css` only. Components and `brand.css` reference `--vt-*` tokens or Starlight slots, and derive tints with `color-mix` in OKLCH; they never carry a literal colour.

**The Outlined Chip Rule.** The wordmark chip is ink with a bright teal mark in light. In dark it has no fill: a 1px rule-coloured outline, "Vital" in ink and the bright teal mark, because an ink chip disappears on the dark ground and a light one reads as a white box.

## Typography

**Display Font:** Host Grotesk Variable (with ui-sans-serif, system-ui)
**Body Font:** Host Grotesk Variable, stylistic set `ss01`
**Label/Mono Font:** Geist Mono Variable (with ui-monospace, SF Mono, Menlo)

**Character:** A plain, slightly technical grotesk set very large and tight for headlines, paired with a geometric mono for anything you press, copy or scan as data. Both are self-hosted through Fontsource; the site fetches nothing from a third party.

### Hierarchy
- **Display Hero** (500, sized to the content column: `100cqi / 9.85` from 50rem up, `100cqi / 5.5` below; line-height 0.96, -0.04em): the home headline only. From 50rem up, one line per sentence; below, each sentence wraps to two lines, balanced, at line-height 1.
- **Display** (500, clamp to 4.5rem, line-height 0.95, -0.04em): home section openers ("What you get", "Where to go").
- **Headline** (500, clamp from 2.5rem to 4rem, line-height 1, -0.04em): the docs page title.
- **Title** (600, 1.75rem, line-height 1.2, -0.02em): prose h2. h3 is 600 at 1.25rem, -0.01em; h4 is 1.0625rem.
- **Lede** (400, clamp to 1.375rem, line-height 1.45, max 52ch, muted): the page description under the title, and the home tagline.
- **Body** (400, 1rem, line-height 1.75): paragraphs and lists capped at 37em (about 75 characters). Body text uses `text-wrap: pretty`; headings use `balance`.
- **Label** (Geist Mono 500, 0.875rem): buttons. The header link is the same face at 0.8125rem.
- **Label Small** (Geist Mono 500, 0.75rem, sentence case): table column heads, pagination labels, last-updated and edit-page metadata.
- **Code** (Geist Mono, 0.8125rem in blocks, 0.8125em inline).

### Named Rules
**The Not-Data Rule.** Type gets large only where it carries no data: the home headline, home section openers, page titles. Tables, code, reference rows and the reading column stay at reading size.

**The Weight Split Rule.** Display sizes are weight 500 at -0.04em; prose headings (h2, h3) are weight 600. Don't put 600 on a display size or 500 on a prose heading.

**The Instrument Label Rule.** Mono sets buttons, the header link, code, `kbd`, table column heads, pagination labels and page metadata. The wordmark is the exception: Host Grotesk 600 at 0.9375rem.

**The Column Headline Rule.** The home headline fills the content column and never leaves it. `.hero` is an inline-size container, and the headline is sized in `cqi` so the longer sentence spans the column: `100cqi / 9.85` from 50rem up, one line per sentence; `100cqi / 5.5` below, each sentence wrapping to two lines. It stays aligned with the tagline and actions. If the headline copy changes, re-measure the longer line in em and change the divisors.

## Layout

Starlight's three-column docs frame: sidebar, a 48rem content column, and the contents rail, under a 3.75rem header that is the page's ground, with no rule beneath it. The sidebar and contents rail have no border lines; groups are set apart by ink group labels and 1.25rem between groups.

Vertical rhythm is set by rules. A prose h2 opens a section with 3.5rem above, a 1px `rule` line across the column, and 1.5rem beneath the line. The first h2 on a page skips the rule. h3 sits 2.25rem below the preceding text. The page header sits 1.5rem below the top bar, with the lede 1rem under the title.

Prose children (`p`, `ul`, `ol`) stop at 37em, while tables span the column (at 72rem and wider they are forced to full width so their rows line up with the section rules) and code blocks span it too. A table wider than the column scrolls sideways and becomes a tab stop only when it actually overflows.

The home page breaks this frame on purpose. The headline is the largest type on the site but stays in the content column. "What you get" is a ruled split: the display heading in a one-third column and definition rows in two-thirds, each row a 15rem term beside its description, separated by hairlines, 1.25rem apart; it collapses to one column under 50rem. "Where to go" is the full-bleed band: 5rem above, 4rem / 4.5rem padding, a 2.5rem gap below its heading, and a card grid inside.

Breakpoints come from Starlight: 50rem (sidebar and header group appear, home grids go to two columns) and 72rem (full-width tables).

## Elevation & Depth

Flat. No element casts a shadow: buttons, cards, search, menu buttons, pagination and code frames all set `box-shadow: none`. Depth is conveyed by three steps of fill (ground, field grey, panel grey), two line weights (hairline and rule), and on hover by the border turning ink. The home band uses a spread `box-shadow` (0 0 0 100vmax) clipped to its rows as a full-bleed technique; it reads as a flat fill, not a shadow.

### Named Rules
**The Hairline Depth Rule.** Things are separated by a 1px line or a fill step, never by a shadow. Hover is a border going to ink, not a lift.

## Shapes

Two radii. Controls (buttons, search, the wordmark chip, inline code, sidebar entries, menu buttons, the focus ring, cards inside the teal band) use 4px. Panels (link cards, pagination cards, callouts, code blocks) use 8px. The `kbd` hint in search is 3px. There are no pills and no circles apart from the rail's rounded stroke ends. Lines are 1px everywhere except the focus outline and the contents-rail strokes, which are 2px.

The home band carries the system's one pattern: a 384px tile of grid lines subdivided into smaller squares in places, masked in `band-line` over the teal.

## Components

### Buttons
Squared and labelled in mono; they read as switches, not pills.
- **Shape:** squared (4px), at least 2.5rem tall, 0.5rem × 1rem padding, 1rem icon.
- **Primary:** teal fill, white label in light, ink label in dark.
- **Hover / Focus:** primary darkens toward ink (86% teal, mixed in OKLCH) over 150ms ease-out. Focus is a 2px teal outline offset 2px.
- **Secondary:** transparent with a 1px `rule` border and ink label; the border goes ink on hover.
- **Minimal:** a teal mono link, underlined 1px at a 4px offset, ink on hover. Used for "GitHub ↗".

### Wordmark Chip
- **Style:** a 2.125rem label chip, 4px corners, the pulse mark (1.0625rem stroke SVG) and "Vital" in Host Grotesk 600 at 0.9375rem, -0.01em. Ink chip with bright teal mark in light; in dark, no fill, a 1px rule outline, ink text and the bright teal mark.

### Cards / Containers
- **Corner Style:** 8px panels.
- **Background:** the page ground; no fill tint.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px hairline, ink on hover, 150ms.
- **Content:** title in 600 at 1rem, description in muted ink at 0.875rem.
- **Pagination:** the same box with a mono 0.75rem label over a 600 1rem title.

### Callouts
- **Style:** a 1px border in the callout's colour at 28%, a 5% tint of it over the ground, 8px corners. Note is ink; tip, caution and danger use the status colours. The title is 600 at 0.875rem. No side stripe.

### Inputs / Fields
- **Search:** a 2.125rem field on field grey with a 1px hairline border and 4px corners, muted 0.8125rem label, a mono `kbd` hint on the ground colour. Hover darkens the border to `rule` and the label to ink. On phones it collapses to an icon with a 44px hit area.

### Navigation
- **Header:** wordmark at the left; on the right one mono "Install →" link (teal, underlined, ink on hover), then the GitHub icon and the theme select. That group hides under 50rem.
- **Sidebar:** group labels in ink, 600 at 0.9375rem; entries in muted ink at 0.9375rem with 0.375rem vertical padding, ink on hover. The current entry is teal-ink text on the pale teal wash, weight 500, 4px corners; under forced colours it gets an outline.
- **Phone menu button:** squared, field grey, hairline border.

### Contents Rail (signature)
The table of contents sits on a 2px hairline rail that runs down the entries' start edge and steps in on an S-curve where a heading nests. The current entry's stretch is drawn over it in teal and slides along the path when the current entry changes (300ms, cubic-bezier(0.32, 0.72, 0, 1)). Under reduced motion it only fades (150ms). Near the end of a page the remaining headings are spread over the last screen of scrolling so the teal reaches the bottom. Entries are muted at 0.875rem; the current one is ink at 500.

### Tables
- **Style:** 0.875rem, tabular figures, line-height 1.5; rows ruled with a 1px hairline, 0.625rem × 0.75rem cells, the first column flush left. Column heads are mono 0.75rem muted on the heavier `rule`. Rows tint to field grey at 60% on hover.

### Code
- **Blocks:** Expressive Code with github-light / github-dark (not dimmed, so plain text reads at ink), panel-grey background, hairline border, 8px corners, no frame shadow, lines wrapped with a 2-character hanging indent. Selection is teal at 24% and the focus border is `ring`, as everywhere else.
- **Copy button:** always visible at 75% (100% on hover and focus), 4px corners, 32px with a pointer and 44px on touch; the code keeps clear of it. "Copied!" is a mono 0.75rem chip on `ok` with no arrow.
- **Install steps (home):** "In Claude Code" and a link to Install for other hosts, mono 0.75rem over a `rule` line; then a numbered list, each step a mono number in a 2rem gutter, a 500-weight label and its own one-line block with its own copy button, ruled between steps, capped at 48rem. A command the reader must complete is shown as a template (`<what it is, who buys it, ...>`), with the worked example under it as mono text in a muted caption, never as a line to copy.
- **Inline:** panel grey, 1px hairline, 4px corners, 0.8125em.

### Home Band (signature)
Full-bleed Band Teal with the subdivided grid ruled over it, holding the display heading "Where to go" in white and a grid of link cards. Inside the band, cards take control corners (4px), a white border at 35%, white titles and `band-muted` descriptions; hover mixes the fill 8% toward white and turns the border solid white. Focus rings turn white inside the band.

## Do's and Don'ts

### Do:
- **Do** take every colour from `src/styles/theme.css` tokens and mix tints with `color-mix(in oklch, ...)`.
- **Do** keep teal to its four jobs: primary buttons, links, where you are, the home band.
- **Do** open a section with a 1px `rule` line across the column and 1.5rem beneath it.
- **Do** use 4px corners on controls and 8px on panels.
- **Do** set buttons, the header link, code, table column heads, pagination labels and page metadata in Geist Mono.
- **Do** set display sizes at weight 500 and -0.04em, and prose headings at 600.
- **Do** cap prose at 37em and let tables and code span the column.
- **Do** give every motion a reduced-motion alternative written next to it.
- **Do** caption sample products (Tallyho, Corvane) as samples wherever they appear.

### Don't:
- **Don't** use shadows for depth or hover; use a fill step or an ink border.
- **Don't** use pill shapes, soft shadowed cards, or blue links on a tinted grey.
- **Don't** colour an element that is not one of teal's jobs or a status.
- **Don't** set tables, code, reference rows or reading text at display size.
- **Don't** put a coloured side stripe on callouts or cards; tint the border and the fill instead.
- **Don't** hard-code colours in components or `brand.css`.
- **Don't** size the home headline to the frame or viewport, or let it out of the content column.
