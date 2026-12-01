/**
 * MaterialCost — single source of truth for site-wide settings.
 *
 * DOMAIN SWITCH (e.g. Month 6 → .com): change SITE_URL below. That's it.
 * Canonicals, sitemap, robots.txt, JSON-LD, Open Graph and the contact
 * e-mail are all derived from this value. Internal links are root-relative.
 */
export const SITE_URL = 'https://materialcost.app';

export const SITE_NAME = 'MaterialCost';
export const SITE_TAGLINE = 'Free Home & DIY Material and Cost Estimators';
export const SITE_DESCRIPTION =
  'Fast, free material and cost calculators for roofing, concrete, fencing, paint & drywall, flooring and yard projects. Imperial & metric, USD, GBP and CAD.';
export const SITE_LOCALE = 'en';
export const THEME_COLOR = '#0f766e';

/** Derived — do not edit. */
export const SITE_DOMAIN = new URL(SITE_URL).hostname;
export const CONTACT_EMAIL = `hello@${SITE_DOMAIN}`;
export const LAST_UPDATED = '2026-12-01';
export const INDEXNOW_KEY = '7ded556b2f6d13006c46a708a3bea236';

/** Build an absolute URL from a root-relative path (for canonicals / JSON-LD only). */
export function absUrl(path = '/'): string {
  return new URL(path, SITE_URL).toString();
}

/* ------------------------------------------------------------------ */
/* Monetization switch (AdSense + affiliate/quote CTAs + FTC notice)   */
/* ------------------------------------------------------------------ */
/** Set to true to enable AdSense slots, quote/shop CTAs, and FTC disclosure lines. */
export const ENABLE_MONETIZATION = false;

/* ------------------------------------------------------------------ */
/* Google AdSense                                                      */
/* ------------------------------------------------------------------ */
export const ADSENSE = {
  /** Flip to true once AdSense is approved. */
  enabled: false,
  /** e.g. "ca-pub-1234567890123456" */
  client: '',
  /** Show reserved, labelled placeholder boxes while ads are disabled. */
  showPlaceholders: true,
  /** Ad unit slot IDs (fill in from the AdSense dashboard). */
  slots: {
    belowCalculator: '',
    inContent: '',
    sidebar: '',
    footer: '',
  },
} as const;

/* ------------------------------------------------------------------ */
/* Affiliate / Quote CTAs — placeholder URLs, swap for partner links.  */
/* ------------------------------------------------------------------ */
export type PillarKey = 'roofing' | 'concrete' | 'fence' | 'paint-drywall' | 'flooring' | 'yard';

export const CTA_LINKS: Record<PillarKey, { quotes: string; shop: string }> = {
  roofing: {
    quotes: 'https://example.com/quotes/roofing?ref=materialcost',
    shop: 'https://example.com/shop/roofing?ref=materialcost',
  },
  concrete: {
    quotes: 'https://example.com/quotes/concrete?ref=materialcost',
    shop: 'https://example.com/shop/concrete?ref=materialcost',
  },
  fence: {
    quotes: 'https://example.com/quotes/fence?ref=materialcost',
    shop: 'https://example.com/shop/fence?ref=materialcost',
  },
  'paint-drywall': {
    quotes: 'https://example.com/quotes/painting?ref=materialcost',
    shop: 'https://example.com/shop/paint?ref=materialcost',
  },
  flooring: {
    quotes: 'https://example.com/quotes/flooring?ref=materialcost',
    shop: 'https://example.com/shop/flooring?ref=materialcost',
  },
  yard: {
    quotes: 'https://example.com/quotes/landscaping?ref=materialcost',
    shop: 'https://example.com/shop/landscaping?ref=materialcost',
  },
};

export const CTA_COPY = {
  quotesHeading: 'Need exact local pricing?',
  quotesButton: 'Compare Free Contractor Quotes',
  shopButton: 'Shop Materials',
} as const;

/** FTC 16 CFR Part 255 — shown beside every affiliate CTA. */
export const AFFILIATE_DISCLOSURE =
  'Disclosure: We may earn a commission when you request quotes or buy through these links, at no extra cost to you.';

/** Mandatory disclaimer — rendered on every tool page and in the footer. */
export const DISCLAIMER =
  'Estimates are for informational planning only. Actual material quantities and contractor costs vary by region—always verify with a local supplier or licensed contractor.';
