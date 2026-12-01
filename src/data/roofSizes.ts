import type { Faq } from '../layouts/CalculatorLayout.astro';

export interface RoofSize {
  sqft: number;
  slug: string;
  label: string;
  homeType: string;
  crewDays: string;
  pitchNote: string;
  savingsNote: string;
  extraFaqs: Faq[];
}

export const ROOF_SIZES: RoofSize[] = [
  {
    sqft: 1000,
    slug: '1000',
    label: '1,000 sq ft',
    homeType: 'a small ranch, bungalow, cottage, or detached two-car garage',
    crewDays: '1 to 2 days',
    pitchNote:
      'On a compact 1,000 sq ft roof footprint, moving from a low 4/12 pitch to a steeper 8/12 pitch adds roughly 148 square feet of surface area—about 1.6 extra roofing squares.',
    savingsNote:
      'Because 1,000 sq ft orders sit near crew mobilization minimums, corrugated 29-gauge panels keep budgets sharpest while standing seam still saves one full shingle replacement over 35–40 years.',
    extraFaqs: [
      {
        q: 'How much does a 1,000 sq ft metal roof cost in 2026?',
        a: 'In 2026, a 1,000 sq ft roof footprint at a 6/12 pitch (12.3 squares incl. waste) averages $9,961 for corrugated steel, $13,036 for stamped steel shingles, and $15,250 for standing seam metal including tear-off.',
      },
      {
        q: 'How many metal panels do I need for a 1,000 sq ft roof?',
        a: 'With 10% waste at a 6/12 pitch (1,230 sq ft billable), you need roughly 35 corrugated panels (3×12 ft), 77 standing seam panels (16 in×12 ft), or 352 stamped steel shingle panels.',
      },
    ],
  },
  {
    sqft: 1500,
    slug: '1500',
    label: '1,500 sq ft',
    homeType: 'a standard three-bedroom ranch or two-story townhome',
    crewDays: '2 to 3 days',
    pitchNote:
      'At 1,500 sq ft, a typical 6/12 pitch expands roof area to 1,677 sq ft (18.4 squares with 10% waste). Complex hips or dormers push waste closer to 15% and add ridge cap trim.',
    savingsNote:
      'At this mid-size footprint, upgrading to 24-gauge PVDF standing seam often pays back through Class 4 hail insurance discounts (10%–25%) and zero replacement cycles over a 30-year mortgage.',
    extraFaqs: [
      {
        q: 'How much does a 1,500 sq ft metal roof cost in 2026?',
        a: 'In 2026, a 1,500 sq ft roof footprint on a 6/12 pitch (18.4 squares incl. waste) averages $14,942 for corrugated steel, $19,554 for steel shingles, and $22,874 for concealed-fastener standing seam with tear-off.',
      },
      {
        q: 'Can a 1,500 sq ft metal roof be installed over existing shingles?',
        a: 'Yes, when local code allows a single-layer layover on wood purlins, skipping tear-off saves roughly $1,845 to $3,690 on a 1,500 sq ft roof—though stripping lets crews inspect roof decking.',
      },
    ],
  },
  {
    sqft: 2000,
    slug: '2000',
    label: '2,000 sq ft',
    homeType: 'a popular single-story suburban home or spacious modern farmhouse',
    crewDays: '3 to 4 days',
    pitchNote:
      'A 2,000 sq ft footprint at a 6/12 pitch measures 2,236 sq ft sloped (24.6 squares with 10% waste). On-site portable roll-formers typically extrude continuous standing seam panels straight to the eaves.',
    savingsNote:
      'Across 2,000 sq ft, standing seam eliminates the 1–2 asphalt re-roofs most owners pay for over 30–40 years, saving roughly $13,000+ in lifetime roofing spend at 3% annual inflation.',
    extraFaqs: [
      {
        q: 'What is the average cost of a 2,000 sq ft metal roof in 2026?',
        a: 'For a 2,000 sq ft footprint on a 6/12 pitch (24.6 squares incl. waste), 2026 US quotes average $19,923 for corrugated panels, $26,072 for steel shingles, and $30,499 for standing seam including tear-off.',
      },
      {
        q: 'How long does it take to install a 2,000 sq ft metal roof?',
        a: 'Most experienced metal roofing crews strip old shingles, install high-temperature underlayment, and lock down 2,000 sq ft of custom standing seam panels in 3 to 4 weather-clear days.',
      },
    ],
  },
  {
    sqft: 2500,
    slug: '2500',
    label: '2,500 sq ft',
    homeType: 'a large custom single-story home, barndominium, or estate layout',
    crewDays: '4 to 6 days',
    pitchNote:
      'At 2,500 sq ft, roof geometry drives cost almost as much as square footage: a simple 6/12 gable yields 30.7 squares, while multi-valley hipped roofs push waste to 15%–20% and add custom flashing hours.',
    savingsNote:
      'On 2,500 sq ft roofs, mill-direct coil orders lower per-square material markups near the Low tier while reflective Kynar finishes cut summer attic heat gain by 10% to 15%.',
    extraFaqs: [
      {
        q: 'How much does a 2,500 sq ft metal roof cost in 2026?',
        a: 'In 2026, a 2,500 sq ft roof footprint at a 6/12 pitch (30.7 squares incl. waste) averages $24,903 for corrugated metal, $32,590 for steel shingles, and $38,124 for standing seam with tear-off.',
      },
      {
        q: 'What gauge steel is best for a 2,500 sq ft residential roof?',
        a: 'For large 2,500 sq ft homes, 24-gauge steel for standing seam (or 26-gauge for corrugated) resists hail denting, oil-canning ripples, and high wind uplift far better than thin 29-gauge panels.',
      },
    ],
  },
];

export const roofSizeUrl = (sqft: number | string) => `/roofing/${sqft}-sq-ft-metal-roof-cost/`;
