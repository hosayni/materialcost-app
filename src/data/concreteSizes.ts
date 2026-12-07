import type { Faq } from '../layouts/CalculatorLayout.astro';

export interface ConcreteSize {
  slug: string;
  label: string;
  length: number;
  width: number;
  useCase: string;
  recommendedThickness: 4 | 6;
  deliveryNote: string;
  reinforcementNote: string;
  sitePrepNote: string;
  extraFaqs: Faq[];
}

export const CONCRETE_SIZES: ConcreteSize[] = [
  {
    slug: '10x10',
    label: '10×10',
    length: 10,
    width: 10,
    useCase: 'a backyard patio, hot tub pad, or small storage shed base',
    recommendedThickness: 4,
    deliveryNote:
      'At 1.36 to 2.04 cubic yards (including 10% waste), a 10×10 pad sits right on the dividing line between DIY premix bags (62 to 92 bags of 80 lb concrete) and a ready-mix short-load truck.',
    reinforcementNote:
      'For a garden shed or patio, 6×6 W1.4/W1.4 welded wire mesh or fiberglass micro-fiber additive controls hairline shrinkage cracks. Hot tub pads carrying 4,000+ lbs of filled water should step up to a #3 rebar grid at 18 inches on center.',
    sitePrepNote:
      'Excavate 6 to 8 inches of topsoil, compact 4 inches of crushed #57 or road-base gravel, and set 2×4 forms (for a 4-inch pour) or 2×6 forms (for a 6-inch pad) with a 1/8-inch per foot slope away from the house.',
    extraFaqs: [
      {
        q: 'How much does a 10×10 concrete slab cost (4 inches thick)?',
        a: 'A 4-inch 10×10 concrete slab (100 sq ft) requires 1.36 cubic yards of concrete (incl. 10% waste) and typically costs $600 to $1,200+ installed ($6–$12/sq ft, plus short-load fees on small ready-mix drops). Upgrade to 6 inches thick if placing a heavy hot tub or equipment.',
      },
      {
        q: 'How many 80 lb bags of concrete for a 10×10 slab?',
        a: 'A 10×10 slab at 4 inches thick needs about 56 bags of 80 lb concrete exact, or 62 bags with 10% waste. At 6 inches thick, plan for 84 exact bags or 92 bags with waste.',
      },
      {
        q: 'Is it cheaper to mix bags or order a truck for a 10×10 concrete slab?',
        a: 'Mixing 62 bags yourself costs roughly $400–$465 in materials plus a mixer rental, making DIY cheaper if you have two helpers. Ready-mix delivery triggers a $150–$250 short-load fee under 5 cubic yards, raising delivered concrete cost to $400–$550.',
      },
    ],
  },
  {
    slug: '12x12',
    label: '12×12',
    length: 12,
    width: 12,
    useCase: 'a dining patio, gazebo foundation, or medium workshop shed',
    recommendedThickness: 4,
    deliveryNote:
      'Pouring 1.96 to 2.93 cubic yards (with 10% waste) requires 88 to 132 eighty-pound bags—nearly 5 tons of dry mix—so most homeowners order a ready-mix truck or towable volumetric mixer instead of hand-mixing.',
    reinforcementNote:
      'Welded wire mesh centered in the slab keeps light residential patios tight, while gazebos, pergolas, and heavy timber sheds benefit from perimeter thickened edges (8 inches deep) with #4 rebar.',
    sitePrepNote:
      'Cut one control joint across the center in both directions (creating four 6×6 ft panels) within 6 to 12 hours of finishing so natural shrinkage cracks follow the scored lines cleanly.',
    extraFaqs: [
      {
        q: 'How much does a 12×12 concrete slab cost (4 inches thick)?',
        a: 'A 4-inch 12×12 concrete slab (144 sq ft) requires 1.96 cubic yards (incl. 10% waste) and typically costs $860 to $1,730 installed ($6–$12/sq ft, with short-load delivery minimums). Step up to 6 inches thick if supporting heavy shop tools or vehicles.',
      },
      {
        q: 'How many yards of concrete for a 12×12 slab?',
        a: 'A 12×12 slab (144 sq ft) requires 1.78 cubic yards exact at 4 inches (1.96 yards with 10% waste) and 2.67 cubic yards exact at 6 inches (2.93 yards with 10% waste).',
      },
      {
        q: 'How much does a 12×12 concrete patio cost installed in 2026?',
        a: 'In 2026, a professionally poured 12×12 broom-finish patio at 4 inches thick typically costs $1,100 to $1,900 ($1,465 average) including site prep, short-load ready-mix, and finishing labor.',
      },
    ],
  },
  {
    slug: '20x20',
    label: '20×20',
    length: 20,
    width: 20,
    useCase: 'a standard two-car garage floor, driveway apron, or large patio',
    recommendedThickness: 6,
    deliveryNote:
      'At 5.43 cubic yards (4 in) to 8.15 cubic yards (6 in) with 10% waste, a 20×20 pour clears the typical 5-yard minimum on most ready-mix trucks, eliminating short-load penalties.',
    reinforcementNote:
      'Vehicle slabs and two-car garages should be poured at 5 to 6 inches thick over compacted gravel using #4 rebar on an 18-inch to 24-inch grid supported on plastic chairs—never left flat on the dirt.',
    sitePrepNote:
      'Divide a 20×20 slab into 10×10 ft control-joint quadrants using a groover or early-entry concrete saw, and include a 6-mil vapor barrier beneath enclosed garage floors to stop slab sweating.',
    extraFaqs: [
      {
        q: 'How much does a 20×20 concrete slab cost (4 inches thick)?',
        a: 'A 4-inch 20×20 concrete slab (400 sq ft) requires 5.43 cubic yards (incl. 10% waste) and typically costs $2,400 to $4,800 installed ($6–$12/sq ft). Upgrade to 6 inches thick (8.15 cubic yards) with #4 rebar for two-car garages, trucks, or workshops.',
      },
      {
        q: 'How many cubic yards is a 20×20 concrete slab?',
        a: 'A 20×20 slab (400 sq ft) needs 5.43 cubic yards at 4 inches thick or 8.15 cubic yards at 6 inches thick when a standard 10% waste allowance is included.',
      },
      {
        q: 'Should a 20×20 garage slab be 4 inches or 6 inches thick?',
        a: 'Patios can use 4 inches, but any 20×20 slab parking cars, SUVs, or pickup trucks should be 5 to 6 inches thick with rebar or heavy wire mesh to prevent edge cracking under tire loads.',
      },
    ],
  },
  {
    slug: '30x30',
    label: '30×30',
    length: 30,
    width: 30,
    useCase: 'a detached three-car garage, hobby shop, or sport court',
    recommendedThickness: 6,
    deliveryNote:
      'At 12.22 to 18.33 cubic yards (incl. 10% waste), a 30×30 slab fills one to two full 10-yard ready-mix trucks; schedule trucks 30 minutes apart so finishing crews avoid cold joints.',
    reinforcementNote:
      'A 900 sq ft shop slab requires #4 rebar at 18 inches on center plus thickened perimeter haunches (12 inches wide by 12 inches deep) if you plan to anchor a steel building or vehicle lift.',
    sitePrepNote:
      'Laser-grade 4 to 6 inches of compacted aggregate base across the 30-foot span and plan 10×10 ft saw-cut control joints to handle seasonal thermal expansion.',
    extraFaqs: [
      {
        q: 'How much does a 30×30 concrete slab cost (4 inches thick)?',
        a: 'A 4-inch 30×30 concrete slab (900 sq ft) requires 12.22 cubic yards (incl. 10% waste) and typically costs $5,400 to $10,800 installed ($6–$12/sq ft). Upgrade to 6 inches thick (18.33 cubic yards) for detached garages, lifts, or heavy shop equipment.',
      },
      {
        q: 'How much does a 30×30 concrete slab cost in 2026?',
        a: 'Expect $5,600 to $10,800 ($7,600 average) for a 4-inch 30×30 slab and $6,900 to $12,900 ($9,300 average) for a 6-inch shop slab with gravel prep, ready-mix, and professional finishing.',
      },
      {
        q: 'How many concrete trucks are needed for a 30×30 slab?',
        a: 'Standard US ready-mix trucks carry 9 to 10 cubic yards, so a 30×30 slab needs two trucks (about 12.2 yards at 4 inches or 18.3 yards at 6 inches).',
      },
    ],
  },
  {
    slug: '30x40',
    label: '30×40',
    length: 30,
    width: 40,
    useCase: 'a pole barn floor, RV garage, or commercial workshop',
    recommendedThickness: 6,
    deliveryNote:
      'Pouring 16.30 to 24.44 cubic yards (with 10% waste) requires two to three full ready-mix trucks and typically a power trowel finish plus a concrete line pump if trucks cannot back up to all sides.',
    reinforcementNote:
      'Heavy workshops and RV pads carrying 15,000+ lb axle loads need 4,000 PSI concrete, 6 inches of depth, and #4 rebar on 16- to 18-inch centers (with 8-inch thickened pads under two-post car lifts).',
    sitePrepNote:
      'Compact sub-base in lifts using a plate compactor or roller, lay 10-mil vapor barrier with taped seams for conditioned pole barns, and saw-cut 10×10 ft relief grids within 12 hours.',
    extraFaqs: [
      {
        q: 'How much does a 30×40 concrete slab cost (4 inches thick)?',
        a: 'A 4-inch 30×40 concrete slab (1,200 sq ft) requires 16.30 cubic yards (incl. 10% waste) and typically costs $7,200 to $14,400 installed ($6–$12/sq ft). Upgrade to 6 inches thick (24.44 cubic yards) with 4,000 PSI concrete for pole barns, RVs, or commercial workshops.',
      },
      {
        q: 'How many yards of concrete for a 30×40 pole barn slab?',
        a: 'A 30×40 slab (1,200 sq ft) takes 16.30 cubic yards at 4 inches thick and 24.44 cubic yards at 6 inches thick including a 10% waste buffer.',
      },
      {
        q: 'What PSI concrete should I order for a 30×40 shop slab?',
        a: 'Specify 4,000 PSI ready-mix (with air entrainment in freeze-thaw northern states) for a 30×40 workshop or RV slab so the surface resists spalling, oil stains, and heavy jack loads.',
      },
    ],
  },
  {
    slug: '40x60',
    label: '40×60',
    length: 40,
    width: 60,
    useCase: 'a large barndominium, metal warehouse, or agricultural shop',
    recommendedThickness: 6,
    deliveryNote:
      'At 32.59 to 48.89 cubic yards (incl. 10% waste), a 40×60 monolithic pour takes 4 to 5 ready-mix trucks, a boom or line pump ($750–$1,500), and a multi-person crew running ride-on power trowels.',
    reinforcementNote:
      'For barndominiums and 2,400 sq ft steel shops, engineers typically specify 4,000 PSI mix, #4 rebar at 16 inches on center, and deep perimeter grade beams (12×18 inches) for structural wall anchors.',
    sitePrepNote:
      'Because 40×60 slabs span 2,400 sq ft, proper soil compaction testing, laser-screeded elevation, and immediate wet-curing or curing compound prevent slab curling along perimeter edges.',
    extraFaqs: [
      {
        q: 'How much does a 40×60 concrete slab cost (4 inches thick)?',
        a: 'A 4-inch 40×60 concrete slab (2,400 sq ft) requires 32.59 cubic yards (incl. 10% waste) and typically costs $14,400 to $28,800 installed ($6–$12/sq ft). Upgrade to 6 inches thick (48.89 cubic yards) with perimeter grade beams for barndominiums, heavy machinery, or metal shops.',
      },
      {
        q: 'How much does a 40×60 concrete slab cost in 2026?',
        a: 'A 40×60 barndominium or shop slab typically runs $16,500 to $31,000+ ($22,800 average at 6 inches) including excavation, gravel base, #4 rebar, ready-mix trucks, pump, and power-trowel labor.',
      },
      {
        q: 'How many yards of concrete for a 40×60 slab?',
        a: 'A 40×60 slab (2,400 sq ft) requires 32.59 cubic yards at 4 inches thick or 48.89 cubic yards at 6 inches thick including 10% waste—roughly 4 to 5 full ready-mix truckloads.',
      },
    ],
  },
];

export const slabSizeUrl = (slug: string) => `/concrete/${slug}-concrete-slab-cost/`;
