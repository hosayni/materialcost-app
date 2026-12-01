# MaterialCost

Fast, 100% client-side Home & DIY material and cost estimators for the US, UK and Canada — https://materialcost.app

Astro (static) + Tailwind CSS v4 + `@astrojs/sitemap`. Zero runtime frameworks; each calculator ships ~5 KB of shared JS plus <1 KB of tool logic.

## Commands

| Command           | Action                                   |
| ----------------- | ---------------------------------------- |
| `npm install`     | Install dependencies                     |
| `npm run dev`     | Dev server at `localhost:4321`           |
| `npm run build`   | Production build → `dist/`               |
| `npm run preview` | Preview the production build             |
| `npm run check`   | Type-check `.astro` / `.ts` files        |

## Cloudflare Pages

- Framework preset: **Astro**
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable (optional): `NODE_VERSION=22`

`public/_headers` sets security headers and immutable caching for `/_astro/*`.

## Project structure

```
src/
  config/site.ts            ← SITE_URL, SITE_NAME, AdSense, CTA/affiliate URLs, disclaimer
  data/tools.ts             ← 6 pillars + tool registry (drives nav, hubs, footer, related tools)
  scripts/calculator.ts     ← tiny runtime: imperial/metric, USD/GBP/CAD, result rendering
  layouts/
    BaseLayout.astro        ← <head>, SEO meta, canonical, JSON-LD, header/footer
    CalculatorLayout.astro  ← tool page contract (above-fold calc, CTA, ads, FAQ, schema)
    PageLayout.astro        ← About / Contact / legal pages
  components/               ← Field, SelectField, CheckboxField, CtaBox, AdSlot, ToolCard…
  pages/
    index.astro             ← homepage
    [pillar]/index.astro    ← /roofing/ /concrete/ /fence/ /paint-drywall/ /flooring/ /yard/
    <pillar>/<tool>.astro   ← individual calculators
    robots.txt.ts           ← generated robots.txt (follows SITE_URL)
    about / contact / privacy-policy / terms / 404
```

## Switching domain (e.g. Month 6 → .com)

Edit **one line** in `src/config/site.ts`:

```ts
export const SITE_URL = 'https://materialcost.com';
```

Canonicals, sitemap, robots.txt, JSON-LD, Open Graph and the contact e-mail all derive from it. Internal links are root-relative everywhere.

## Adding a new calculator

1. Register it in `src/data/tools.ts` (`TOOLS` array) — it appears automatically in its hub page, footer (if `featured`) and related-tools sidebar.
2. Create `src/pages/<pillar>/<slug>.astro`:

```astro
---
import CalculatorLayout, { type Faq } from '../../layouts/CalculatorLayout.astro';
import Field from '../../components/Field.astro';
import { getTool } from '../../data/tools';
const tool = getTool('yard', 'gravel-calculator');
const faqs: Faq[] = [{ q: '…', a: '…' }];
---
<CalculatorLayout tool={tool} faqs={faqs}>
  <Field name="length" label="Length" unit="ft" value={10} />   <!-- values authored in imperial -->
  <Field name="price" label="Price" money unit="per-yd3" value={45} />
  <Fragment slot="content"><h2>How it works</h2>…</Fragment>
</CalculatorLayout>

<script>
  import { initCalculator } from '../../scripts/calculator';
  initCalculator((c) => {
    const L = c.num('length');            // always imperial base units
    if (!(L > 0)) return null;
    return [{ label: 'Result', value: c.qty(L, 'ft'), primary: true }];
  });
</script>
```

## Monetisation switches

- **AdSense:** set `ADSENSE.enabled = true`, `ADSENSE.client` and slot IDs in `site.ts`. Slots reserve their height up-front (no CLS). Set `showPlaceholders: false` to hide empty boxes before approval.
- **Affiliate / quote CTAs:** replace the `example.com` placeholders in `CTA_LINKS`. Links carry `rel="sponsored nofollow noopener"` and an FTC disclosure is rendered beside every CTA.
