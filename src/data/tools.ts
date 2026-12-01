import type { PillarKey } from '../config/site';

export interface Pillar {
  slug: PillarKey;
  name: string;
  shortName?: string;
  title: string;
  description: string;
  /** SVG path data (24×24, stroke-based). */
  icon: string;
  intro: string[];
  tips: string[];
}

export interface Tool {
  slug: string;
  pillar: PillarKey;
  name: string;
  /** <title> / H1 */
  title: string;
  /** Meta description */
  description: string;
  /** One-liner shown under H1 & on cards */
  summary: string;
  featured?: boolean;
  cta: 'quotes' | 'shop' | 'both';
}

export const PILLARS: Pillar[] = [
  {
    slug: 'roofing',
    name: 'Roofing',
    title: 'Roofing Calculators — Shingles, Squares & Roof Cost',
    description:
      'Free roofing calculators: estimate roof area, squares, shingle bundles, underlayment and material cost from your house footprint and roof pitch.',
    icon: 'M3 11.5 12 4l9 7.5M5 10v10h14V10',
    intro: [
      'Roofing is sold by the "square" — 100 square feet of roof surface. Because a sloped roof is larger than the footprint of the house, getting the pitch right is the single biggest factor in an accurate estimate.',
      'Use the tools on this page to turn simple ground measurements into roof area, squares, bundles and a material budget before you call a roofer.',
    ],
    tips: [
      'Measure the house footprint at ground level, then add the eave and rake overhangs.',
      'Most 3-tab and architectural shingles come 3 bundles per square.',
      'Add 10% waste for simple gable roofs and 15% or more for hips, valleys and dormers.',
    ],
  },
  {
    slug: 'concrete',
    name: 'Concrete',
    title: 'Concrete Calculators — Slabs, Bags & Cubic Yards',
    description:
      'Free concrete calculators: work out cubic yards or cubic meters, premix bags and ready-mix cost for slabs, patios, driveways and footings.',
    icon: 'M12 3 3 7.5v9L12 21l9-4.5v-9L12 3Zm0 0v18M3 7.5l9 4.5 9-4.5',
    intro: [
      'Concrete is ordered by volume — cubic yards in the US and Canada, cubic meters in the UK. Small jobs are usually mixed from premix bags, while larger pours are cheaper with a ready-mix truck.',
      'Our concrete tools convert length, width and thickness into volume, bag counts and cost for both options so you can choose the most economical approach.',
    ],
    tips: [
      'A standard patio or walkway slab is 4 in (10 cm) thick; driveways are usually 5–6 in.',
      'Order 5–10% extra to cover uneven sub-grade and spillage.',
      'Above roughly 1 cubic yard, ready-mix delivery is often cheaper and faster than bags.',
    ],
  },
  {
    slug: 'fence',
    name: 'Fence',
    title: 'Fence Calculators — Posts, Rails, Pickets & Cost',
    description:
      'Free fence calculators: estimate posts, rails, pickets, post concrete and total material cost for wood privacy and picket fences.',
    icon: 'M5 21V6l2-2 2 2v15M15 21V6l2-2 2 2v15M3 10h18M3 16h18',
    intro: [
      'A fence estimate starts with the total run length and the post spacing. From there you can derive the number of sections, posts, horizontal rails and vertical pickets.',
      'The fence tools on this page give you a complete bill of materials — including concrete for setting posts — so nothing is missed on the supply run.',
    ],
    tips: [
      'Call 811 (US) or your local utility locate service before digging post holes.',
      '8 ft (2.4 m) post spacing is common for wood; use 6 ft for heavy or tall fences.',
      'Check HOA rules and local permits for maximum fence height.',
    ],
  },
  {
    slug: 'paint-drywall',
    name: 'Paint & Drywall',
    title: 'Paint & Drywall Calculators — Paint, Drywall & Attic Insulation',
    description:
      'Free paint, drywall, and insulation calculators: estimate room paint, 4×8/4×12 drywall sheets, mud, whole-home painting, and attic insulation costs.',
    icon: 'M4 4h13v5H4zM17 6.5h3V12h-8v3M10 15h4v6h-4z',
    intro: [
      'Interior painting, drywall hanging, and attic insulation all start with room square footage. Subtract openings where appropriate, apply coverage per coat or sheet, and compare DIY materials against pro bids.',
      'These calculators handle the arithmetic in imperial or metric units so you buy the right materials and budget accurately.',
    ],
    tips: [
      'Most interior paints cover about 350–400 sq ft per gallon (roughly 9–10 m² per liter).',
      'Order 10% extra drywall for cutout waste and 5/8" Type X board for attached garages.',
      'Check DOE zone R-value targets (commonly R-49 to R-60) before topping up attic insulation.',
    ],
  },
  {
    slug: 'flooring',
    name: 'Flooring',
    title: 'Flooring Calculators — Tile, Laminate, Carpet & Hardwood',
    description:
      'Free flooring calculators: estimate square footage, boxes, waste allowance, grout, carpet yards, underlayment, and DIY vs. pro installation cost.',
    icon: 'M3 3h18v18H3zM3 9h18M3 15h18M9 3v6M15 9v6M9 15v6',
    intro: [
      'Flooring is sold by square foot, box, or square yard. The key to an accurate order is adding the right waste allowance for your layout pattern and factoring in subfloor prep, underlayment, or padding.',
      'Our flooring tools estimate tile boxes and grout, laminate DIY vs. pro costs, carpet square yards, and overall material budgets.',
    ],
    tips: [
      'Add 5–7% waste for straight lay, 10% as a safe default and 15% for diagonal or herringbone.',
      'Let laminate and hardwood acclimate in the room for 48 hours before installing.',
      'Keep one spare box of tile or planks for future repairs.',
    ],
  },
  {
    slug: 'yard',
    name: 'Yard & Landscaping',
    shortName: 'Yard',
    title: 'Yard & Landscaping Calculators — Asphalt, Gravel, Topsoil & Decks',
    description:
      'Free yard and outdoor calculators: estimate asphalt driveway tonnage, gravel, topsoil and mulch cubic yards, deck lumber boards, and 2026 US project costs.',
    icon: 'M12 21v-8m0 0c0-5 3-8 8-9-1 5-4 8-8 9Zm0 0C12 8 9 5 4 4c1 5 4 8 8 9Z',
    intro: [
      'Outdoor projects rely on area, depth, and bulk weight conversions. Asphalt and gravel are ordered by the ton or cubic yard, topsoil and mulch by cubic yard or bag, and decks by board width and span.',
      'Use the yard tools on this page to compare bagged vs. bulk delivery, tonnage, lumber counts, and installed 2026 US cost ranges.',
    ],
    tips: [
      'Compact 4–6 inches of crushed road base beneath asphalt driveways and heavy gravel paths.',
      'Bulk soil or mulch delivery usually beats bags once you need more than 2–3 cubic yards.',
      'Space 5/4×6 deck boards with a 1/8-inch drainage gap and allow 10% cutting waste.',
    ],
  },
];

export const TOOLS: Tool[] = [
  {
    slug: 'shingle-calculator',
    pillar: 'roofing',
    name: 'Roof Shingle Calculator',
    title: 'Roof Shingle Calculator — Squares, Bundles & Cost',
    description:
      'Free roof shingle calculator. Enter your house size, overhang and roof pitch to estimate roof area, squares, shingle bundles, underlayment and material cost.',
    summary: 'Roof area, squares, bundles and material cost from footprint and pitch.',
    featured: false,
    cta: 'both',
  },
  {
    slug: 'roofing-estimate-calculator',
    pillar: 'roofing',
    name: 'Roofing Estimate Calculator',
    title: 'Roofing Estimate Calculator (2026) — New Roof Cost Breakdown',
    description:
      'Free 2026 new roof estimate calculator. Enter home footprint, roof pitch, material type, and tear-off to get roofing squares plus Low, Average, and High US costs.',
    summary: 'Estimate roofing squares, material cost, labor range, and total 2026 US roof replacement cost.',
    featured: true,
    cta: 'both',
  },
  {
    slug: 'metal-roof-cost-estimator',
    pillar: 'roofing',
    name: 'Metal Roof Cost Estimator',
    title: 'Metal Roof Cost Estimator (2026) — Panels, Squares & Quote',
    description:
      'Free 2026 metal roof cost estimator. Calculate panels, squares, and Low, Average, and High US metal roof quotes for corrugated, standing seam, and steel shingles.',
    summary: 'Estimate metal panels, roofing squares, and installed 2026 US quote ranges by panel type and pitch.',
    featured: true,
    cta: 'both',
  },
  {
    slug: 'flat-roof-replacement-cost',
    pillar: 'roofing',
    name: 'Flat Roof Replacement Cost Calculator',
    title: 'Flat Roof Replacement Cost (2026) — TPO, EPDM & PVC Estimator',
    description:
      'Calculate 2026 flat roof replacement cost for TPO, EPDM, Modified Bitumen, and PVC membranes. Get Low, Average, and High US totals with optional old roof removal.',
    summary: 'Estimate 2026 US replacement cost for TPO, EPDM, Modified Bitumen, and PVC flat roofs.',
    featured: false,
    cta: 'both',
  },
  {
    slug: 'metal-vs-shingles-cost',
    pillar: 'roofing',
    name: 'Metal vs. Shingles Roof Cost Calculator',
    title: 'Cost of Steel Roof vs. Shingles (2026) — 30-Year Comparator',
    description:
      'Compare the 2026 cost of a steel roof versus asphalt shingles side by side over 30 years, including upfront cost, replacement cycles, maintenance, and lifespan.',
    summary: 'Interactive 30-year side-by-side comparison of steel roof vs. asphalt shingle upfront and lifecycle cost.',
    featured: false,
    cta: 'both',
  },
  {
    slug: 'slab-calculator',
    pillar: 'concrete',
    name: 'Concrete Slab Calculator',
    title: 'Concrete Slab Calculator — Cubic Yards, Bags & Cost',
    description:
      'Free concrete slab calculator. Estimate cubic yards or cubic meters, 40/60/80 lb premix bags and ready-mix cost for patios, driveways and shed bases.',
    summary: 'Volume, premix bag count and ready-mix cost for any slab.',
    featured: true,
    cta: 'both',
  },
  {
    slug: 'concrete-block-calculator',
    pillar: 'concrete',
    name: 'Concrete Block Calculator',
    title: 'Concrete Block Calculator (2026) — CMU Blocks, Mortar & Cost',
    description:
      'Free 2026 concrete block calculator. Enter wall length, height, 8x8x16 CMU size, and waste % to get blocks needed, mortar bags, and Low, Average, and High US costs.',
    summary: 'Estimate 8×8×16 CMU blocks, Type S mortar bags, and 2026 US material cost for any block wall.',
    featured: true,
    cta: 'both',
  },
  {
    slug: 'concrete-price-per-yard',
    pillar: 'concrete',
    name: 'Concrete Price Per Yard Calculator',
    title: 'Concrete Price Per Yard (2026) — Ready-Mix & Delivery Estimator',
    description:
      'Free 2026 concrete price per yard calculator. Estimate ready-mix cost by cubic yards or slab dimensions, including PSI grade, short-load fees, and pump delivery.',
    summary: 'Calculate 2026 US ready-mix concrete price per yard, short-load fees, and pump delivery.',
    featured: false,
    cta: 'both',
  },
  {
    slug: 'fence-calculator',
    pillar: 'fence',
    name: 'Fence Calculator',
    title: 'Fence Calculator (2026) — Posts, Rails, Pickets & Cost',
    description:
      'Free 2026 fence calculator. Enter linear feet, 6ft or 8ft spacing, height, gates, and Wood, Vinyl, or Chain Link for posts, concrete bags, and total cost.',
    summary: 'Posts, rails, pickets, gates, concrete bags, and 2026 US cost for Wood, Vinyl, or Chain Link.',
    featured: true,
    cta: 'both',
  },
  {
    slug: 'cost-to-replace-a-fence',
    pillar: 'fence',
    name: 'Cost to Replace a Fence Calculator',
    title: 'Cost to Replace a Fence (2026) — Removal & Install Estimator',
    description:
      'Calculate the 2026 cost to replace a fence by linear feet, height, gate count, and material (Wood, Cedar, Vinyl, Chain Link, Aluminum) with old fence removal.',
    summary: 'Estimate 2026 US fence replacement cost per foot including old fence removal and new gates.',
    featured: true,
    cta: 'both',
  },
  {
    slug: 'chain-link-fence-cost',
    pillar: 'fence',
    name: 'Chain Link Fence Cost Calculator',
    title: 'Chain Link Fence Cost Calculator (2026) — Price Per Foot',
    description:
      'Free 2026 chain link fence cost calculator. Estimate mesh rolls, posts, concrete bags, gates, and Low, Average, and High US installed quotes.',
    summary: 'Calculate mesh rolls, posts, gates, and 2026 US installed cost for galvanized or vinyl chain link.',
    featured: false,
    cta: 'both',
  },
  {
    slug: 'paint-calculator',
    pillar: 'paint-drywall',
    name: 'Paint Calculator',
    title: 'Paint Calculator — How Much Paint Do I Need?',
    description:
      'Free room paint calculator. Estimate wall and ceiling area, gallons or liters of paint for multiple coats and the total paint cost for any room.',
    summary: 'Gallons or liters of paint and cost for walls and ceilings.',
    featured: true,
    cta: 'both',
  },
  {
    slug: 'drywall-calculator',
    pillar: 'paint-drywall',
    name: 'Drywall Calculator',
    title: 'Drywall Calculator (2026) — 4×8 & 4×12 Sheets, Mud, Tape & Cost',
    description:
      'Free 2026 drywall calculator. Enter room dimensions to estimate 4×8 or 4×12 drywall sheets, joint compound, paper tape, screws, and Low, Average, and High US costs.',
    summary: 'Estimate 4×8 or 4×12 drywall sheets, joint compound, tape, screws, and 2026 US cost.',
    featured: false,
    cta: 'both',
  },
  {
    slug: 'cost-to-paint-1500-sq-ft',
    pillar: 'paint-drywall',
    name: 'Cost to Paint a 1,500 Sq Ft House Interior',
    title: 'Cost to Paint a 1,500 Sq Ft House Interior (2026) — DIY vs. Pro',
    description:
      'Calculate the 2026 cost to paint a 1500 sq ft house interior. Customize square footage, coats, paint grade, ceilings, and trim to compare DIY vs. professional quotes.',
    summary: 'Compare 2026 US DIY vs. pro interior painting cost for a 1,500 sq ft home (customizable).',
    featured: false,
    cta: 'both',
  },
  {
    slug: 'attic-insulation-calculator',
    pillar: 'paint-drywall',
    name: 'Attic Insulation Calculator',
    title: 'Attic Insulation Calculator (2026) — Blown-In, Batts & Spray Foam',
    description:
      'Free 2026 attic insulation calculator. Enter attic sq ft, target R-value, and Blown-In Fiberglass, Cellulose, or Spray Foam to estimate bags, depth, and US cost.',
    summary: 'Estimate blown-in bags, spray foam board feet, air sealing, and 2026 US attic insulation cost.',
    featured: true,
    cta: 'both',
  },
  {
    slug: 'flooring-calculator',
    pillar: 'flooring',
    name: 'Flooring Calculator',
    title: 'Flooring Calculator — Square Footage, Boxes & Cost',
    description:
      'Free flooring calculator for laminate, vinyl plank, hardwood and tile. Estimate square footage with waste, boxes to buy, underlayment and total cost.',
    summary: 'Area with waste, boxes to buy and total flooring cost.',
    featured: true,
    cta: 'both',
  },
  {
    slug: 'tile-sq-ft-calculator',
    pillar: 'flooring',
    name: 'Tile Sq Ft Calculator',
    title: 'Tile Sq Ft Calculator (2026) — Tiles, Boxes, Grout & Cost',
    description:
      'Free 2026 tile calculator. Enter room sq ft, tile size, and waste % to calculate tile count, boxes, thinset, grout, and Low, Average, and High US installed costs.',
    summary: 'Calculate tile count, boxes, thinset, grout, and 2026 US installed cost for any room.',
    featured: true,
    cta: 'both',
  },
  {
    slug: 'laminate-flooring-cost-calculator',
    pillar: 'flooring',
    name: 'Laminate Flooring Installation Cost Calculator',
    title: 'Laminate Flooring Installation Cost Calculator (2026) — DIY vs. Pro',
    description:
      'Calculate 2026 laminate flooring installation cost. Enter square feet, plank grade, underlayment, and old floor removal to compare DIY materials vs. pro install.',
    summary: 'Estimate boxes, underlayment, and 2026 US DIY vs. pro laminate flooring installation cost.',
    featured: false,
    cta: 'both',
  },
  {
    slug: 'carpet-cost-calculator',
    pillar: 'flooring',
    name: 'Carpet Cost Calculator',
    title: 'Carpet Cost Calculator (2026) — Sq Ft, Sq Yards & Install',
    description:
      'Free 2026 carpet cost calculator. Enter room dimensions, carpet grade, padding, and tear-out to get square feet, square yards, and US installed cost ranges.',
    summary: 'Estimate carpet square feet, square yards, padding, and 2026 US installed cost.',
    featured: false,
    cta: 'both',
  },
  {
    slug: 'mulch-calculator',
    pillar: 'yard',
    name: 'Mulch Calculator',
    title: 'Mulch Calculator — Cubic Yards, Bags & Cost',
    description:
      'Free mulch calculator. Estimate cubic yards or cubic meters of mulch, number of bags and bagged vs bulk delivery cost for garden beds.',
    summary: 'Cubic yards, bag count and bagged vs bulk mulch cost.',
    featured: false,
    cta: 'both',
  },
  {
    slug: 'asphalt-calculator',
    pillar: 'yard',
    name: 'Asphalt Calculator',
    title: 'Asphalt Calculator (2026) — Tons & Driveway Cost Estimator',
    description:
      'Free 2026 asphalt driveway cost calculator. Enter driveway length, width, compacted thickness, and base prep to get hot-mix asphalt tonnage and US installed costs.',
    summary: 'Estimate hot-mix asphalt tonnage, base prep, and 2026 US asphalt driveway cost.',
    featured: true,
    cta: 'both',
  },
  {
    slug: 'gravel-calculator',
    pillar: 'yard',
    name: 'Gravel Calculator',
    title: 'Gravel Calculator (2026) — Cubic Yards, Tons & Driveway Cost',
    description:
      'Free 2026 gravel driveway cost calculator. Enter area, depth, and stone type to calculate cubic yards, tons, delivery, and Low, Average, and High US cost.',
    summary: 'Estimate cubic yards, tons, delivery, and 2026 US cost for crushed stone, pea gravel, or road base.',
    featured: false,
    cta: 'both',
  },
  {
    slug: 'topsoil-calculator',
    pillar: 'yard',
    name: 'Topsoil Calculator',
    title: 'Topsoil Calculator (2026) — Cubic Yards, 40 lb Bags & Cost',
    description:
      'Free 2026 topsoil and mulch calculator. Calculate cubic yards, 40 lb or 2 cu ft bags, and bulk delivery vs. bagged cost for lawns and raised garden beds.',
    summary: 'Calculate cubic yards, 40 lb / 2 cu ft bag counts, and bulk vs. bagged soil or mulch cost.',
    featured: false,
    cta: 'both',
  },
  {
    slug: 'deck-calculator',
    pillar: 'yard',
    name: 'Deck Calculator',
    title: 'Deck Calculator (2026) — Deck Boards, Joists & Cost Estimator',
    description:
      'Free 2026 deck board calculator. Enter deck dimensions, board width, and Pressure Treated, Cedar, or Composite to estimate boards, screws, and US build cost.',
    summary: 'Estimate deck boards, fasteners, and 2026 US DIY vs. pro cost for wood or composite decks.',
    featured: true,
    cta: 'both',
  },
];

export const toolUrl = (t: Pick<Tool, 'pillar' | 'slug'>) => `/${t.pillar}/${t.slug}/`;
export const pillarUrl = (slug: PillarKey) => `/${slug}/`;

export function getPillar(slug: PillarKey): Pillar {
  const p = PILLARS.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown pillar: ${slug}`);
  return p;
}

export function getTool(pillar: PillarKey, slug: string): Tool {
  const t = TOOLS.find((x) => x.pillar === pillar && x.slug === slug);
  if (!t) throw new Error(`Unknown tool: ${pillar}/${slug}`);
  return t;
}

export const toolsInPillar = (slug: PillarKey) => TOOLS.filter((t) => t.pillar === slug);
export const featuredTools = () => TOOLS.filter((t) => t.featured);
