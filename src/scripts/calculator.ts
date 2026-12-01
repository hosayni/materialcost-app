/**
 * MaterialCost calculator runtime (~2 KB, zero dependencies).
 *
 * - All inputs are authored in IMPERIAL base units.
 * - Inputs with `data-u="<kind>"` are converted automatically when the user
 *   switches to metric; `ctx.num()` always returns the imperial base value,
 *   so tool formulas only ever deal with one unit system.
 * - Unit + currency preference persists in localStorage and is auto-detected
 *   from the browser locale on first visit (en-GB → metric/GBP, en-CA → CAD).
 */

export type Units = 'imperial' | 'metric';
export type Currency = 'USD' | 'GBP' | 'CAD';
export type Kind =
  | 'ft'
  | 'in'
  | 'sqft'
  | 'sqyd'
  | 'cuft'
  | 'yd3'
  | 'gal'
  | 'lb'
  | 'ton'
  | 'per-sqft'
  | 'per-ft'
  | 'per-yd3'
  | 'per-gal'
  | 'sqft-per-gal';

/** metric = imperial × f */
export const KINDS: Record<Kind, { f: number; imp: string; met: string }> = {
  ft: { f: 0.3048, imp: 'ft', met: 'm' },
  in: { f: 2.54, imp: 'in', met: 'cm' },
  sqft: { f: 0.09290304, imp: 'sq ft', met: 'm²' },
  sqyd: { f: 0.836127, imp: 'sq yd', met: 'm²' },
  cuft: { f: 0.0283168, imp: 'cu ft', met: 'm³' },
  yd3: { f: 0.764555, imp: 'cu yd', met: 'm³' },
  gal: { f: 3.78541, imp: 'gal', met: 'L' },
  lb: { f: 0.453592, imp: 'lb', met: 'kg' },
  ton: { f: 0.907185, imp: 'tons', met: 'tonnes' },
  'per-sqft': { f: 10.7639, imp: 'per sq ft', met: 'per m²' },
  'per-ft': { f: 3.28084, imp: 'per ft', met: 'per m' },
  'per-yd3': { f: 1.30795, imp: 'per cu yd', met: 'per m³' },
  'per-gal': { f: 0.264172, imp: 'per gal', met: 'per L' },
  'sqft-per-gal': { f: 0.0245424, imp: 'sq ft/gal', met: 'm²/L' },
};

const CURRENCY_LOCALE: Record<Currency, string> = { USD: 'en-US', GBP: 'en-GB', CAD: 'en-CA' };
const CURRENCY_SYMBOL: Record<Currency, string> = { USD: '$', GBP: '£', CAD: 'C$' };
const CURRENCY_RATE: Record<Currency, number> = { USD: 1, GBP: 0.79, CAD: 1.38 };
const PREF_KEY = 'mc-prefs';

export interface Row {
  label: string;
  value: string;
  /** Large headline stat */
  primary?: boolean;
  /** Highlighted cost line */
  total?: boolean;
  note?: string;
}

export interface CostTiers {
  heading?: string;
  low: { label?: string; value: string; note?: string };
  avg: { label?: string; value: string; note?: string };
  high: { label?: string; value: string; note?: string };
}

export interface CompareTable {
  heading?: string;
  headers: [string, string, string];
  rows: Array<{ label: string; colA: string; colB: string; highlight?: boolean }>;
  verdict?: string;
}

export interface RichResult {
  rows: Row[];
  tiers?: CostTiers;
  compare?: CompareTable;
}

export interface Ctx {
  units: Units;
  currency: Currency;
  metric: boolean;
  /** Numeric input value in IMPERIAL base units (NaN if empty/invalid). */
  num(name: string): number;
  bool(name: string): boolean;
  str(name: string): string;
  /** Format a currency amount in the active currency. */
  money(n: number): string;
  /** Scale a US-dollar benchmark into the active currency and format it. */
  usd(amount: number): string;
  /** Format an imperial quantity in the active unit system, with unit label. */
  qty(imperialValue: number, kind: Kind, digits?: number): string;
  /** Convert an imperial quantity to the active unit system (number only). */
  conv(imperialValue: number, kind: Kind): number;
  unit(kind: Kind): string;
  int(n: number): string;
  fmt(n: number, digits?: number): string;
}

export type Compute = (ctx: Ctx) => Row[] | RichResult | null;

function loadPrefs(): { units: Units; currency: Currency } {
  try {
    const raw = localStorage.getItem(PREF_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if ((p.units === 'imperial' || p.units === 'metric') && p.currency in CURRENCY_LOCALE) return p;
    }
  } catch {
    /* ignore */
  }
  const lang = (navigator.language || 'en-US').toLowerCase();
  if (lang.endsWith('-gb') || lang.endsWith('-uk') || lang.endsWith('-ie')) return { units: 'metric', currency: 'GBP' };
  if (lang.endsWith('-ca')) return { units: 'imperial', currency: 'CAD' };
  return { units: 'imperial', currency: 'USD' };
}

function savePrefs(p: { units: Units; currency: Currency }) {
  try {
    localStorage.setItem(PREF_KEY, JSON.stringify(p));
  } catch {
    /* ignore */
  }
}

const round = (n: number, d = 2) => {
  const m = 10 ** d;
  return Math.round(n * m) / m;
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function initCalculator(compute: Compute): void {
  const form = document.querySelector<HTMLFormElement>('[data-calc-form]');
  const out = document.querySelector<HTMLElement>('[data-calc-result]');
  if (!form || !out) return;

  const prefs = loadPrefs();
  const unitInputs = Array.from(form.querySelectorAll<HTMLInputElement>('input[data-u]'));

  // Imperial base values (source of truth — avoids rounding drift on toggle).
  const base = new Map<HTMLInputElement, number>();
  unitInputs.forEach((el) => base.set(el, parseFloat(el.value)));

  const fmt = (n: number, digits = 2) =>
    new Intl.NumberFormat('en-US', { maximumFractionDigits: digits }).format(n);

  const ctxFor = (): Ctx => {
    const metric = prefs.units === 'metric';
    const conv = (v: number, k: Kind) => (metric ? v * KINDS[k].f : v);
    const unit = (k: Kind) => (metric ? KINDS[k].met : KINDS[k].imp);
    const field = (name: string) =>
      form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | RadioNodeList | null;
    const formatMoney = (n: number) =>
      new Intl.NumberFormat(CURRENCY_LOCALE[prefs.currency], {
        style: 'currency',
        currency: prefs.currency,
        maximumFractionDigits: n >= 100 ? 0 : 2,
      }).format(n);
    return {
      units: prefs.units,
      currency: prefs.currency,
      metric,
      num(name) {
        const el = field(name);
        if (!el) return NaN;
        if (el instanceof HTMLInputElement && el.dataset.u) return base.get(el) ?? NaN;
        return parseFloat(el.value);
      },
      bool(name) {
        const el = field(name);
        return el instanceof HTMLInputElement ? el.checked : false;
      },
      str(name) {
        return field(name)?.value ?? '';
      },
      money: formatMoney,
      usd(amount) {
        return formatMoney(amount * CURRENCY_RATE[prefs.currency]);
      },
      qty(v, k, digits = 2) {
        return `${fmt(conv(v, k), digits)} ${unit(k)}`;
      },
      conv,
      unit,
      int: (n) => fmt(Math.round(n), 0),
      fmt,
    };
  };

  const paintLabels = () => {
    const metric = prefs.units === 'metric';
    document.querySelectorAll<HTMLElement>('span[data-u]').forEach((el) => {
      const k = el.dataset.u as Kind;
      if (KINDS[k]) el.textContent = metric ? KINDS[k].met : KINDS[k].imp;
    });
    document.querySelectorAll<HTMLElement>('[data-cur]').forEach((el) => {
      el.textContent = CURRENCY_SYMBOL[prefs.currency];
    });
    document.querySelectorAll<HTMLElement>('[data-imperial][data-metric]').forEach((el) => {
      el.textContent = (metric ? el.dataset.metric : el.dataset.imperial) ?? '';
    });
  };

  const paintInputs = () => {
    const metric = prefs.units === 'metric';
    unitInputs.forEach((el) => {
      const v = base.get(el);
      if (v === undefined || Number.isNaN(v)) return;
      const k = el.dataset.u as Kind;
      el.value = String(round(metric ? v * KINDS[k].f : v, metric && KINDS[k].f < 0.1 ? 3 : 2));
    });
  };

  const render = () => {
    let raw: Row[] | RichResult | null = null;
    try {
      raw = compute(ctxFor());
    } catch {
      raw = null;
    }
    const res: RichResult | null = Array.isArray(raw) ? { rows: raw } : raw;
    if (!res || !res.rows || res.rows.length === 0) {
      out.innerHTML =
        '<p class="py-6 text-center text-sm text-slate-500">Enter valid measurements above to see your estimate.</p>';
      return;
    }
    const primary = res.rows.filter((r) => r.primary);
    const rest = res.rows.filter((r) => !r.primary);

    const tiersHtml = res.tiers
      ? `<div class="mt-3">
          <div class="mb-1.5 text-xs font-semibold tracking-wide text-slate-500 uppercase">${esc(res.tiers.heading ?? '2026 US estimated cost range')}</div>
          <div class="grid grid-cols-3 gap-2">
            ${[
              { def: 'Low', item: res.tiers.low, cls: 'border-slate-200 bg-slate-50', lbl: 'text-slate-600', val: 'text-slate-900' },
              { def: 'Average', item: res.tiers.avg, cls: 'border-brand-600/40 bg-brand-50 ring-1 ring-brand-600/20', lbl: 'text-brand-800', val: 'text-brand-800' },
              { def: 'High', item: res.tiers.high, cls: 'border-slate-200 bg-slate-50', lbl: 'text-slate-600', val: 'text-slate-900' },
            ]
              .map(
                (t) => `<div class="rounded-lg border p-2.5 ${t.cls}">
                  <div class="text-[11px] font-semibold uppercase ${t.lbl}">${esc(t.item.label ?? t.def)}</div>
                  <div class="mt-0.5 text-base font-extrabold tabular-nums sm:text-lg ${t.val}">${esc(t.item.value)}</div>
                  ${t.item.note ? `<div class="mt-0.5 text-[11px] leading-tight text-slate-500">${esc(t.item.note)}</div>` : ''}
                </div>`,
              )
              .join('')}
          </div>
        </div>`
      : '';

    const compareHtml = res.compare
      ? `<div class="mt-3">
          ${res.compare.heading ? `<div class="mb-1.5 text-xs font-semibold tracking-wide text-slate-500 uppercase">${esc(res.compare.heading)}</div>` : ''}
          <div class="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table class="w-full border-collapse text-left text-xs sm:text-sm">
              <thead class="bg-slate-50 text-slate-700">
                <tr>
                  <th class="border-b border-slate-200 px-2.5 py-2 font-semibold sm:px-3">${esc(res.compare.headers[0])}</th>
                  <th class="border-b border-slate-200 px-2.5 py-2 text-right font-semibold sm:px-3">${esc(res.compare.headers[1])}</th>
                  <th class="border-b border-slate-200 px-2.5 py-2 text-right font-semibold sm:px-3">${esc(res.compare.headers[2])}</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${res.compare.rows
                  .map(
                    (r) => `<tr class="${r.highlight ? 'bg-brand-50 font-semibold text-slate-900' : ''}">
                      <td class="px-2.5 py-2 text-slate-700 sm:px-3">${esc(r.label)}</td>
                      <td class="px-2.5 py-2 text-right tabular-nums sm:px-3">${esc(r.colA)}</td>
                      <td class="px-2.5 py-2 text-right tabular-nums sm:px-3">${esc(r.colB)}</td>
                    </tr>`,
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
          ${res.compare.verdict ? `<p class="mt-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-900 sm:text-sm">${esc(res.compare.verdict)}</p>` : ''}
        </div>`
      : '';

    out.innerHTML = `
      <div class="grid grid-cols-2 gap-2 ${primary.length > 2 ? 'sm:grid-cols-3' : ''}">
        ${primary
          .map(
            (r) => `<div class="rounded-lg bg-brand-700 p-3 text-white">
              <div class="text-xs font-medium text-brand-100">${esc(r.label)}</div>
              <div class="mt-0.5 text-xl font-extrabold tabular-nums sm:text-2xl">${esc(r.value)}</div>
              ${r.note ? `<div class="mt-0.5 text-[11px] text-brand-100">${esc(r.note)}</div>` : ''}
            </div>`,
          )
          .join('')}
      </div>
      ${tiersHtml}
      ${compareHtml}
      ${
        rest.length
          ? `<dl class="mt-3 divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white text-sm">
          ${rest
            .map(
              (r) => `<div class="flex items-baseline justify-between gap-3 px-3 py-2 ${r.total ? 'bg-brand-50 font-semibold text-slate-900' : ''}">
                <dt class="${r.total ? '' : 'text-slate-600'}">${esc(r.label)}${r.note ? ` <span class="text-xs font-normal text-slate-400">${esc(r.note)}</span>` : ''}</dt>
                <dd class="text-right tabular-nums ${r.total ? 'text-base text-brand-800' : 'font-medium text-slate-900'}">${esc(r.value)}</dd>
              </div>`,
            )
            .join('')}
        </dl>`
          : ''
      }`;
  };

  const syncPrefControls = () => {
    form.querySelectorAll<HTMLInputElement>('input[name="mc-units"]').forEach((r) => (r.checked = r.value === prefs.units));
    const cur = form.querySelector<HTMLSelectElement>('select[name="mc-currency"]');
    if (cur) cur.value = prefs.currency;
  };

  form.addEventListener('input', (e) => {
    const t = e.target as HTMLInputElement;
    if (t.name === 'mc-units' || t.name === 'mc-currency') return;
    if (t instanceof HTMLInputElement && t.dataset.u) {
      const v = parseFloat(t.value);
      const k = t.dataset.u as Kind;
      base.set(t, prefs.units === 'metric' ? v / KINDS[k].f : v);
    }
    render();
  });

  form.addEventListener('change', (e) => {
    const t = e.target as HTMLInputElement | HTMLSelectElement;
    if (t.name === 'mc-units') {
      prefs.units = t.value as Units;
      savePrefs(prefs);
      paintInputs();
      paintLabels();
      render();
    } else if (t.name === 'mc-currency') {
      prefs.currency = t.value as Currency;
      savePrefs(prefs);
      paintLabels();
      render();
    } else if (t instanceof HTMLSelectElement || t.type === 'checkbox' || t.type === 'radio') {
      render();
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    render();
    out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  form.addEventListener('reset', () => {
    requestAnimationFrame(() => {
      unitInputs.forEach((el) => base.set(el, parseFloat(el.defaultValue)));
      syncPrefControls();
      paintInputs();
      render();
    });
  });

  syncPrefControls();
  paintInputs();
  paintLabels();
  render();
}
