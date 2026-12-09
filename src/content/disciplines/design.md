---
title: Design assets
description: Using design-brief for art direction, decks, social graphics and a single landing page, with example requests and what it delivers.
---

The `design` agent uses `design-brief` for art direction and one-off launch assets. For a site
worked through with options and review, it uses the four skills in
[Site design](/disciplines/site-design/).

## `design-brief`

```text
Make my launch deck look good. We're Trailhead, a small-business scheduling app for hair salons and barbershops. It's a 10-slide investor-ish launch deck and I have Adobe Express.
```

```text
We need launch social creative and a landing page for Vaultline, an enterprise data-security platform sold to CISOs at regulated banks. Message and voice are in .vital/brand.md. Give me feed, story, and OG graphics plus the landing page.
```

### What you get

**Art direction**, defined once and applied to every asset:

- Type: a heading and body pairing, named from Adobe Fonts or Express.
- Colour: a small palette with exact hex values, and the light and dark logic.
- Layout, imagery style, and three adjectives the visuals should evoke.
- The surface's mode, usually Persuade for launch surfaces, and a place on impeccable's direction
  dimensions (expressive axis, tone, density, distinctiveness, audience and constraints), with a
  one-line scene sentence. "Make it look
  expensive" is turned into these values before any visual choice.

**A build-ready brief per asset:** purpose, channel, exact dimensions, copy blocks, colour and
font choices, imagery direction and export format.

| Asset | Size |
| --- | --- |
| Social feed | 1080×1080 |
| Story or reel | 1080×1920 |
| Link preview (OG) | 1200×630 |
| Deck slide | 1920×1080, 16:9 |
| Ads | The platform's required sizes, stated |

**Adobe directions** you can follow: which Express template type to start from, how to set the
Brand Kit, what to change, how to export, and which heavier work belongs in Photoshop,
Illustrator, InDesign, Premiere or Firefly.

### What it produces directly

| Asset | Produced as |
| --- | --- |
| Landing page | One self-contained HTML file with inline CSS and JavaScript, for your engineers to deploy |
| Deck | Slides through the `pptx` skill when the host has it; slide-by-slide Markdown otherwise |
| Static graphics | The Express build specification |

Saved to `.vital/design/`.

### Good to know

- Message and voice come from `.vital/brand.md`.
- Charts follow the `dataviz` skill when the host has it.

- Every asset must be reproducible in your Adobe tools. A specification you cannot rebuild is
  treated as a failed deliverable.
- Every asset is checked against an anti-slop list: no default system or Inter display face, no
  cyan-to-purple gradient, no frosted-glass hero. Asking for those gets alternatives. See
  [impeccable](/guides/connectors/#impeccable).
- A full redesign and migration of an existing site is not done here. Vital hands that to
  impeccable.
- If you have no host for the landing page, it recommends Cloudflare Workers static assets, with
  Turnstile and server-side validation on every form. Your engineers deploy it.
