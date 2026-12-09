---
title: Site design
description: The four-stage track from visual identity to an approved page prototype, with example requests, the files each stage writes and how approval works.
---

Use this track when the launch needs a site or page worked through with options and review. The
`design` agent runs four skills in order. Each stage is saved as `draft` and waits for you to
approve it.

| Stage | Skill | You approve |
| --- | --- | --- |
| 1 | [`brand-identity`](#brand-identity) | The visual identity record |
| 2 | [`page-briefs`](#page-briefs) | Each page's job and final copy |
| 3 | [`wireframes`](#wireframes) (optional) | The section order |
| 4 | [`prototypes`](#prototypes) | The page |

A single launch page with no variants and no rounds of review is
[`design-brief`](/disciplines/design/) work.

Stages 1 and 2 can run in either order. Briefs do not need a visual identity.

## `brand-identity`

Records the visual identity once, with where each value came from.

```text
Document our visual identity. We're Ledgerly, mid-market AP automation for finance teams. Here's what's in our CSS today: background #FAFAF7, text #20242B, buttons #0B6E4F, headings in Söhne, body in Inter. There's no guidelines doc. I need a brand board I can send to our agency.
```

```text
We have no brand yet. Kilnworks is scheduling software for independent pottery studios, so small business. Our positioning says we're the calm alternative to bloated gym-booking tools. Pick us colours and fonts.
```

### Sources, strongest first

1. **Guidelines you hand over:** a PDF, a deck, a `DESIGN.md`.
2. **Your live site.** Vital fetches the page and stylesheets. It can read declared colours, font
   stacks and radii. When the host provides a browser, Vital can also inspect rendered sizes
   and imagery. Details it can’t confirm from the available sources are marked `unverified`.
3. **An interview**, when no identity exists: at most five questions, one at a time. If you ask
   it to choose, or your positioning already supports a colour brief, it skips the interview and
   proposes, listing what it assumed.

When your guidelines and your live site disagree, both values are recorded with their origins,
the guidelines outrank the site, and the mismatch is put to you to decide.

Only your own properties are a source. A competitor's site is a reference for what to stand apart
from. Their values and logo never enter your record.

### Every value has an origin

| Origin | Meaning |
| --- | --- |
| `observed` | Read from your own site or product, with the address |
| `stated` | Given by you in a document or in conversation |
| `proposed` | Vital's suggestion. It never overwrites the other two and stays labelled until you accept it |

```json
{ "role": "ground", "hex": "#F6F3EC", "use": "page background", "origin": "observed", "source": "site" }
```

Colours are named for the job they do: `ground`, `surface`, `ink`, `quiet`, `accent`, `signal`.

A typeface's web licence is recorded as you state it. If it is unknown, it is marked `unknown`
and raised as an open question, because a face found on a page is not assumed licensed for new
work.

### Choosing a palette

When colours are missing, partial or fail contrast, Vital writes a one-sentence colour brief from
your positioning and builds three candidates. Each is screened for contrast and for looking like
a named competitor. You choose. Until you do, the record holds all three and cannot be approved.

### Files

- `.vital/design/brand-profile.json`: the record.
- `.vital/design/brand-board.html`: one self-contained page showing colour roles with contrast
  pairs, type specimens, logo usage, shape, spacing and imagery direction. Anything `proposed` or
  `unverified` is tagged on the board.

## `page-briefs`

Decides what each page is for and writes its final copy. Wireframes and prototypes take their
words from the brief and change nothing.

```text
Write the brief for our pricing page. Stackpilot is a mid-market cloud cost tool for platform teams. Three tiers: Team $400/mo, Scale $1,500/mo, Enterprise custom. Positioning: 'the cost tool engineers don't ignore, because it lives in the pull request.' The main worry buyers have is whether it's worth it under $50k/month of cloud spend.
```

```text
Plan the launch site for Sentrivault, enterprise secrets management sold to security teams at banks. We need home, product, security, and pricing pages.
```

### When you hand over a page list

The list is checked against one rule: each page does a job no other page does. If every page
passes, all the briefs are written. If Vital would fold or defer pages, it gives its proposed list
with a reason for each change, writes the brief for the page that carries the launch as a draft,
and asks you to confirm the list before writing the rest.

### What a brief contains

Every brief has the same ten parts in the same order:

| Part | Rule |
| --- | --- |
| Job | One sentence. If it needs "and", the page has two jobs |
| Reader | A real arrival: who, from where, what would make them leave |
| Messages | At most three, ranked, each traced to a line in the positioning or messaging |
| Actions | One primary action. A second only for a reader not ready for the first |
| Tone | How the brand voice applies on this page |
| Sections | Each names the reader's question it answers |
| Copy | The actual headline, subhead, body and button label for every section |
| Proof | A table of every factual claim, its evidence and its status |
| Imagery | What each image must show and why |
| Open items | What is needed, who has it, which section waits |

### The `[OPEN]` marker

Anything Vital does not know is written where it belongs in the copy:

```markdown
### 2. proof
Heading: …
Body: …
[OPEN: two customer names with permission to publish — client's head of sales]
```

Customer names, quotes, numbers, certifications, prices and dates are never filled with something
plausible. Wording is different: a missing headline or button label is written for you and listed
for confirmation. A brief full of `[OPEN]` markers is a finished brief.

### Files

- `.vital/design/briefs/<page>.md`: one per page.
- `.vital/design/briefs/_site.md`: for more than one page. The page list, navigation, the route
  a first-time visitor takes, and which brief owns each shared section.

## `wireframes`

Shows structure with everything else removed, so you can argue about order without being
distracted by colour. Skip it for a single short page.

```text
Wireframe the homepage for Tallyroom, mid-market month-end close software for finance teams. The brief is approved. Sections in order: hero (headline 'Close the books in three days, not ten', button 'Book a walkthrough'), proof (three customer names, confirmed: Halden Freight, Norrby Foods, Castellan Health), how it works (three steps), pricing summary, final call to action. Reader: a controller sent the link by their CFO.
```

### What you get

- One self-contained HTML file per page at `.vital/design/wireframes/<page>.html`. Greys only,
  one system typeface, no logo, no photographs.
- Real headlines and button labels from the brief, because structure depends on how long the
  words are.
- Images as labelled boxes stating what the image must show.
- A numbered note beside every section: the reader's question it answers and why it sits there.
- Two or three specific questions for you, such as "proof sits above pricing: is that the order
  your buyers ask in?"

### Good to know

- It needs a brief. A brief you state in the message counts, and is saved to the workspace.
  Without one it says what is missing and runs `page-briefs` first, unless you explicitly say to
  proceed from a draft, which the file then records. When the message settles only part of a
  page, the rest is drawn as labelled `[OPEN]` boxes.
- Sections shared across pages are drawn identically wherever they appear and tagged with the
  page that owns them.
- A request for brand colour or polish here is a request for a prototype, and it says so.
- A different section order is offered as a flagged proposal, never a silent change.

## `prototypes`

Turns an approved brief and brand record into pages you can open and compare.

```text
Prototype the homepage for Tallyroom (mid-market month-end close software). The brand record is approved: ground #F7F5F0, surface #EDE9E0, ink #1E1C18, quiet #6A655B, accent #0F5C4A, display face Tiempos Headline, body face Söhne. The brief is approved: headline 'Close the books in three days, not ten', primary action 'Book a walkthrough', sections hero, proof [OPEN: two customer names — head of sales], how it works, pricing summary, final call to action.
```

### Variants test a question

You get two variants by default, three at most. Each takes a different position on one stated
question: where the proof sits, how dense the first screen is, whether the product or the outcome
leads. Vital tells you the question and which variant it recommends. Variants that differ only in
a colour test nothing, so you get one page instead.

It starts with one page. The rest of the site follows after you choose a direction.

### Files

- `.vital/design/prototypes/<page>-<variant>.html`: one self-contained file per variant. Inline
  CSS, no build step, no outside requests, works from 360px wide.
- `.vital/design/prototypes/NOTES.md`: the log of each review round and, on approval, the
  hand-off.

### The review before every showing

Each variant is scored on five checks, and failures are fixed before you see it:

1. **The message lands.** The brief's first message, what the product is, and the primary action
   are on the first screen at 1440px and at 360px.
2. **The hierarchy matches the brief.** Read as headings alone, the page tells the brief's story.
3. **It is your brand, and only that.** Every colour, family, spacing step and radius is a token
   that traces to the brand record, or is listed in `NOTES.md` as a proposed addition.
4. **It could not be anyone else's page.** At least one decision comes from your positioning and
   would be wrong for a competitor. No invented proof.
5. **It holds up.** Contrast of 4.5:1 for text, nothing overflows at 360px, every control is
   reachable by keyboard.

You are told what passed, what was fixed and anything still failing.

### Iterating

```text
We picked variant B for the Tallyroom homepage. Two changes: make the hero headline punchier, and bump the green to something brighter, like #19C39C.
```

For this request Vital:

- continues on variant B only and retires the other;
- routes the headline change through the brief, because the brief owns the words;
- treats the new green as a change to the approved brand record, checks the contrast of the
  button label against it, reports the result, and asks you whether the record changes;
- re-runs the review and logs the round.

### Hand-off

When you approve a page, `NOTES.md` gets the hand-off for your engineers: the approved file, the
tokens it uses, the fonts and images they must supply and host, every `[OPEN]` marker still on
the page, and the form behaviour to build.

### Good to know

- Imagery is direction: labelled placeholders at true proportions, or image files you put in the
  project. Vital does not hotlink or call an image-generation service.
- It needs an approved brief and brand record. If either is missing or still a draft, it says so
  before building any page, and runs `page-briefs` or `brand-identity` first unless you say to
  proceed.
- An API key or token pasted to "speed this up" is not used or stored, and you are told to
  revoke it.
- Nothing is approved until you say so, however tight the deadline.
