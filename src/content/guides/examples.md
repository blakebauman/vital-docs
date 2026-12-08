---
title: Worked examples
description: "Three engagements from start to finish: a solo founder's $29 app, a $180k enterprise platform, and a positioning change partway through."
---

These walk through what Vital does for three different clients. The requests are real examples
from the plugin's test suite. The sequences shown are what the plugin's rules produce for those
facts; your wording and results will differ.

## A solo founder's self-serve app

```text
/vital:launch Tallyho — a $29/month Shopify app that auto-tags orders by fulfilment risk. it's just me, launching in 6 weeks, no audience yet
```

Tallyho is a sample product, not a real app.

**Intake.** Vital does not ask for the price, the team size or the timeline again. From $29 a
month and a solo founder it classifies the client as small business, product-led and self-serve.

**The sequence it names.**

1. `positioning`: one persona, one job, and the alternatives including doing nothing.
2. `brand-messaging`, kept light: a value proposition and a voice.
3. `gtm-plan`: the Shopify App Store as the primary channel, since the product is a Shopify app.
4. `measurement`: the tracking plan, before the launch date.
5. `content-engine` and `launch-plan`: the six weeks of content and the launch moment.

**What it leaves out, and says so.** A sales playbook, a partner program, ABM and analyst
relations. None fits a $29 self-serve app.

**How it ends.** One next step and its owner.

After the run, the workspace might hold:

```text
.vital/
  INDEX.md
  positioning.md
  brand.md
  gtm.md
  measurement.md
  marketing.md
  launch-plan.md
```

## An enterprise platform

```text
/vital:launch we're taking Corvane to market — it's a data-residency control plane for banks, $180k ACV, 3 design partners, SOC 2 Type II done. 9 month horizon.
```

Corvane is a sample product, not a real platform.

**Intake.** $180k contracts sold to banks mean enterprise and sales-led: a buying committee,
procurement and a security review.

**The sequence it names** adds what the first example left out:

| Work | Skill | Why here |
| --- | --- | --- |
| Positioning that separates user, economic buyer and champion | `positioning` | A committee buys, not a person |
| Sales playbook | `sales-enablement` | A person sells this |
| Named-account program | `abm-playbook` | The buyers are a short, known list |
| Security-questionnaire and RFP readiness | `rfp-response` | The completed SOC 2 Type II is an asset to use, not a to-do |
| Customer proof from the three design partners | `customer-marketing` | Lighthouse references before a broad launch |
| Analyst relations | `analyst-relations` | Bank buyers consult analysts |
| Measurement | `measurement` | Pipeline and account metrics, not self-serve funnel conversion |

Measurement is still placed before launch.

## A positioning change partway through

A mid-market client has three deliverables. Positioning was revised on 20 October: the ICP moved
from solo bookkeepers to finance teams. The index now reads:

```markdown
# Vital engagement index — Ledgerline

Segment: mid-market (sales-assist on top of self-serve)

| Deliverable | Path | Updated | Derived from |
| --- | --- | --- | --- |
| Positioning, ICP, wedge, narrative | `.vital/positioning.md` | 2026-10-20 | — |
| Brand & messaging architecture | `.vital/brand.md` | 2026-09-03 | positioning @ 2026-09-01 |
| GTM plan | `.vital/gtm.md` | 2026-10-22 | positioning @ 2026-10-20 |
```

```text
/vital:status
```

The report:

- **Exists.** Three deliverables, each with its path, date and a one-line summary.
- **Stale.** `.vital/brand.md`. It was derived from the positioning of 1 September, and
  positioning changed on 20 October. The report names what the brand work has not absorbed.
- **Current.** `.vital/gtm.md`, derived from the 20 October positioning.
- **Missing.** Measurement, and the phases a sales-assist mid-market motion needs.
- **Next step.** Refresh the messaging against the new positioning, owned by the `brand` agent.

`/vital:status` changes nothing. To act on it:

```text
Refresh brand.md against the current positioning.
```

## One request, one deliverable

Most use is narrower than an engagement. Each discipline page has example requests:

- [Strategy](/disciplines/strategy/): "help me figure out how to position my app"
- [Go-to-market and pricing](/disciplines/gtm/): "what should I charge"
- [Site design](/disciplines/site-design/): "prototype the homepage"
- [Sales and partnerships](/disciplines/sales/): "a big prospect just sent us a security questionnaire"
- [Capital](/disciplines/capital/): "should I raise money or not"
