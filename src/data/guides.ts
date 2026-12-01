import type { PillarKey } from '../config/site';
import { LAST_UPDATED } from '../config/site';

export interface GuideToolRef {
  href: string;
  name: string;
  kicker: string;
  cta: string;
  summary: string;
}

export interface Guide {
  slug: string;
  pillar: PillarKey;
  title: string;
  seoTitle: string;
  description: string;
  summary: string;
  readTime: string;
  updated: string;
  /** Calculator callouts embedded inside the guide (first after intro, second+ near bottom). */
  calculators: GuideToolRef[];
  /** Calculator page paths (with trailing slash) that should display a "Related Guides" link back to this guide. */
  relatedCalculatorPaths: string[];
}

export const GUIDES: Guide[] = [
  {
    slug: 'how-much-does-a-yard-of-concrete-weigh',
    pillar: 'concrete',
    title: 'How Much Does a Yard of Concrete Weigh? (Wet, Cured & Truck Limits)',
    seoTitle: 'How Much Does a Yard of Concrete Weigh? (2026 Mix & Load Reference)',
    description:
      'Learn exact weight per cubic yard for wet, cured, lightweight, and crushed-stone concrete, plus ready-mix truck axle limits and pickup payload caps.',
    summary:
      'One cubic yard of standard normal-weight concrete weighs roughly 4,050 lb (just over 2 tons) wet and 3,900–4,000 lb once cured—critical for truck access, pump sizing, and pickup hauls.',
    readTime: '4 min read',
    updated: LAST_UPDATED,
    calculators: [
      {
        href: '/concrete/concrete-price-per-yard/',
        name: 'Concrete Price Per Yard Calculator',
        kicker: 'Calculate your exact pour',
        cta: 'Open Concrete Price Per Yard Estimator',
        summary: 'Size cubic yards, PSI mix upgrades, short-load charges, and pump delivery costs.',
      },
      {
        href: '/concrete/20x20-concrete-slab-cost/',
        name: '20×20 Concrete Slab Cost Calculator',
        kicker: 'Planning a two-car garage or patio slab?',
        cta: 'Open 20×20 Concrete Slab Estimator',
        summary: 'Pre-filled 400 sq ft calculator comparing 4-inch vs. 6-inch cubic yards, weight, and 2026 US cost.',
      },
    ],
    relatedCalculatorPaths: [
      '/concrete/concrete-price-per-yard/',
      '/concrete/20x20-concrete-slab-cost/',
      '/concrete/slab-calculator/',
    ],
  },
  {
    slug: 'bagged-vs-ready-mix-concrete',
    pillar: 'concrete',
    title: 'Bagged vs. Ready-Mix Concrete: Exact 2026 Break-Even Point',
    seoTitle: 'Bagged vs. Ready-Mix Concrete (2026) — Bag Yield & Cost Break-Even',
    description:
      'Compare 80 lb premix concrete bags against short-load ready-mix truck delivery across 0.5 to 5 cubic yards, including labor, mixer rental, and 2026 short-load fees.',
    summary:
      'Ready-mix delivery overtakes 80 lb premix bags around 1.25 to 1.5 cubic yards once you factor in short-load fees ($125–$250), pallet handling, and cold-joint risk.',
    readTime: '4 min read',
    updated: LAST_UPDATED,
    calculators: [
      {
        href: '/concrete/concrete-price-per-yard/',
        name: 'Concrete Price Per Yard Calculator',
        kicker: 'Compare truck vs. premix pricing',
        cta: 'Open Concrete Price Per Yard Estimator',
        summary: 'Estimate ready-mix delivery fees, short-load minimums, and effective per-yard pricing.',
      },
      {
        href: '/concrete/10x10-concrete-slab-cost/',
        name: '10×10 Concrete Slab Cost Calculator',
        kicker: 'Pricing a 10×10 patio or shed pad?',
        cta: 'Open 10×10 Concrete Slab Estimator',
        summary: 'See exact 80 lb bag counts (62 bags at 4″) vs. ready-mix delivery cost for a 100 sq ft pad.',
      },
    ],
    relatedCalculatorPaths: [
      '/concrete/concrete-price-per-yard/',
      '/concrete/10x10-concrete-slab-cost/',
      '/concrete/slab-calculator/',
    ],
  },
  {
    slug: 'how-to-measure-a-roof-without-climbing',
    pillar: 'roofing',
    title: 'How to Measure a Roof Without Climbing It (3 Safe Field Methods)',
    seoTitle: 'How to Measure a Roof Without Climbing (2026 Pitch & Area Guide)',
    description:
      'Measure house footprint, roof overhang, pitch multiplier from the attic or ground, and waste factors safely without setting foot on the roof.',
    summary:
      'Combine ground-level footprint measurements, an inside attic rafter pitch check, and the matching slope multiplier to calculate roofing squares within 2%–4% from the ground.',
    readTime: '5 min read',
    updated: LAST_UPDATED,
    calculators: [
      {
        href: '/roofing/roofing-estimate-calculator/',
        name: 'Roofing Estimate Calculator',
        kicker: 'Turn ground measurements into squares',
        cta: 'Open Roofing Estimate Calculator',
        summary: 'Convert home footprint, pitch multiplier, and tear-off options into 2026 installed estimates.',
      },
      {
        href: '/roofing/metal-roof-cost-estimator/',
        name: 'Metal Roof Cost Estimator',
        kicker: 'Pricing standing seam or corrugated panels?',
        cta: 'Open Metal Roof Cost Estimator',
        summary: 'Calculate panel counts, roofing squares, and 2026 US quote ranges by metal profile and slope.',
      },
    ],
    relatedCalculatorPaths: [
      '/roofing/roofing-estimate-calculator/',
      '/roofing/metal-roof-cost-estimator/',
      '/roofing/shingle-calculator/',
    ],
  },
  {
    slug: 'standing-seam-vs-corrugated-metal-roof',
    pillar: 'roofing',
    title: 'Standing Seam vs. Corrugated Metal Roof: 2026 Cost & Fastener Guide',
    seoTitle: 'Standing Seam vs. Corrugated Metal Roof (2026) — Cost & Specs',
    description:
      'Compare concealed-clip standing seam against exposed-fastener corrugated metal roofs on steel gauge, neoprene washer upkeep, Kynar paint, and 30-year US cost.',
    summary:
      'Concealed-fastener standing seam costs nearly twice as much upfront as 29-gauge exposed-fastener corrugated steel ($11–$17 vs. $5.50–$9.50/sq ft) but removes decades of washer replacements.',
    readTime: '5 min read',
    updated: LAST_UPDATED,
    calculators: [
      {
        href: '/roofing/metal-roof-cost-estimator/',
        name: 'Metal Roof Cost Estimator',
        kicker: 'Price both panel styles for your area',
        cta: 'Open Metal Roof Cost Estimator',
        summary: 'Compare Low, Average, and High 2026 installed quotes for standing seam, corrugated, and steel shingles.',
      },
      {
        href: '/roofing/metal-vs-shingles-cost/',
        name: 'Metal vs. Shingles Roof Cost Calculator',
        kicker: 'Comparing steel against asphalt over 30 years?',
        cta: 'Open Metal vs. Shingles Comparator',
        summary: 'Run a 30-year upfront plus replacement-cycle cost comparison side by side.',
      },
    ],
    relatedCalculatorPaths: ['/roofing/metal-roof-cost-estimator/', '/roofing/metal-vs-shingles-cost/'],
  },
  {
    slug: 'wood-vs-vinyl-vs-chain-link-fence-cost',
    pillar: 'fence',
    title: 'Wood vs. Vinyl vs. Chain Link Fence Cost: 2026 Price & Maintenance',
    seoTitle: 'Wood vs. Vinyl vs. Chain Link Fence Cost (2026 US Comparison)',
    description:
      'Compare 2026 installed cost per foot, DIY material kits, 20-year maintenance expenses, wind resistance, and lifespan for pressure-treated wood, cedar, vinyl, and chain link.',
    summary:
      'Chain link delivers the lowest installed price ($18–$36/ft), pressure-treated wood keeps upfront privacy affordable ($28–$52/ft), and vinyl wins on zero-stain maintenance over 20+ years.',
    readTime: '5 min read',
    updated: LAST_UPDATED,
    calculators: [
      {
        href: '/fence/fence-calculator/',
        name: 'Fence Calculator',
        kicker: 'Build a complete post, rail & picket takeoff',
        cta: 'Open Fence Calculator',
        summary: 'Estimate posts, rails, pickets, concrete bags, gates, and 2026 DIY or installed cost.',
      },
      {
        href: '/fence/cost-to-replace-a-fence/',
        name: 'Cost to Replace a Fence Calculator',
        kicker: 'Removing an old fence before building new?',
        cta: 'Open Fence Replacement Estimator',
        summary: 'Include old-fence tear-out and post extraction alongside 2026 material and gate pricing.',
      },
      {
        href: '/fence/chain-link-fence-cost/',
        name: 'Chain Link Fence Cost Calculator',
        kicker: 'Evaluating galvanized or black vinyl chain link?',
        cta: 'Open Chain Link Cost Estimator',
        summary: 'Calculate 50 ft mesh rolls, terminal/line posts, top rail, and Low/Avg/High quotes.',
      },
    ],
    relatedCalculatorPaths: [
      '/fence/fence-calculator/',
      '/fence/cost-to-replace-a-fence/',
      '/fence/chain-link-fence-cost/',
    ],
  },
  {
    slug: 'how-many-gallons-of-paint-per-sq-ft',
    pillar: 'paint-drywall',
    title: 'How Many Gallons of Paint Do You Need Per Sq Ft? (2026 Spec Guide)',
    seoTitle: 'How Many Gallons of Paint Per Sq Ft? (2026 Wall & Home Coverage)',
    description:
      'Real-world paint coverage rates per gallon for smooth drywall, fresh sheetrock mud, textured walls, and masonry, plus floor-to-wall multipliers and worked examples.',
    summary:
      'One gallon of quality latex paint covers 350–400 sq ft on sealed drywall, drops to 250–300 sq ft on bare mud or textured plaster, and requires 10–12 gallons for two coats in a 1,500 sq ft home.',
    readTime: '4 min read',
    updated: LAST_UPDATED,
    calculators: [
      {
        href: '/paint-drywall/cost-to-paint-1500-sq-ft/',
        name: 'Cost to Paint a 1,500 Sq Ft House Interior',
        kicker: 'Estimate whole-home paint gallons & labor',
        cta: 'Open 1,500 Sq Ft Interior Paint Estimator',
        summary: 'Customize floor sq ft, coats, paint tier, ceilings, and trim to compare DIY vs. pro pricing.',
      },
      {
        href: '/paint-drywall/drywall-calculator/',
        name: 'Drywall Calculator',
        kicker: 'Hanging new sheetrock before priming?',
        cta: 'Open Drywall Calculator',
        summary: 'Calculate 4×8 or 4×12 gypsum sheets, joint compound buckets, tape, screws, and cost.',
      },
    ],
    relatedCalculatorPaths: [
      '/paint-drywall/cost-to-paint-1500-sq-ft/',
      '/paint-drywall/drywall-calculator/',
      '/paint-drywall/paint-calculator/',
    ],
  },
];

export const guideUrl = (slug: string) => `/guides/${slug}/`;

export function getGuide(slug: string): Guide {
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) throw new Error(`Unknown guide: ${slug}`);
  return g;
}

export const guidesInPillar = (pillar: PillarKey) => GUIDES.filter((g) => g.pillar === pillar);

export function guidesForCalculator(calcPath: string): Guide[] {
  const normalized = calcPath.endsWith('/') ? calcPath : `${calcPath}/`;
  return GUIDES.filter((g) => g.relatedCalculatorPaths.includes(normalized));
}
