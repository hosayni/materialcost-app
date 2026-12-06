/**
 * MaterialCost calculator runtime (~3 KB, zero dependencies).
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
  'per-sqft': { f: 10.7639, imp: '/sq ft', met: '/m²' },
  'per-ft': { f: 3.28084, imp: '/ft', met: '/m' },
  'per-yd3': { f: 1.30795, imp: '/yd³', met: '/m³' },
  'per-gal': { f: 0.264172, imp: '/gal', met: '/L' },
  'sqft-per-gal': { f: 0.0245424, imp: 'sf/gal', met: 'm²/L' },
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

export interface BreakdownSegment {
  label: string;
  amount: number;
  tone: 'blueprint' | 'rust' | 'slate';
}

export interface CostBreakdown {
  heading?: string;
  /** Set true when segment amounts are US-dollar benchmarks (scales via ctx.usd). */
  usd?: boolean;
  segments: BreakdownSegment[];
}

export interface RichResult {
  rows: Row[];
  tiers?: CostTiers;
  compare?: CompareTable;
  breakdown?: CostBreakdown;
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

function enhanceSpecTables(): void {
  document.querySelectorAll<HTMLTableElement>('.prose-mc table').forEach((table) => {
    const parent = table.parentElement;
    if (parent && !parent.classList.contains('overflow-x-auto')) {
      const wrap = document.createElement('div');
      wrap.className = 'mb-5 overflow-x-auto';
      parent.insertBefore(wrap, table);
      wrap.appendChild(table);
      table.style.marginBottom = '0';
    }

    const headCells = Array.from(table.querySelectorAll('thead th'));
    const bodyRows = Array.from(table.querySelectorAll('tbody tr'));
    if (headCells.length < 2 || bodyRows.length === 0) return;

    headCells.forEach((th, colIdx) => {
      if (colIdx === 0) return;
      const cells = bodyRows
        .map((tr) => tr.children[colIdx] as HTMLElement | undefined)
        .filter((td): td is HTMLElement => Boolean(td));
      if (!cells.length) return;
      const allNumeric = cells.every((td) => {
        const txt = (td.textContent ?? '').trim();
        return txt === '—' || /^(\$|£|C\$|R-|\d)/.test(txt);
      });
      if (allNumeric) {
        th.classList.add('text-right');
        cells.forEach((td) => td.classList.add('text-right', 'font-mono', 'tabular-nums', 'whitespace-nowrap'));
      }
    });
  });
}

async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* fallback below */
    }
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

export function initCalculator(compute: Compute): void {
  enhanceSpecTables();

  const form = document.querySelector<HTMLFormElement>('[data-calc-form]');
  const out = document.querySelector<HTMLElement>('[data-calc-result]');
  if (!form || !out) return;

  const prefs = loadPrefs();
  const unitInputs = Array.from(form.querySelectorAll<HTMLInputElement>('input[data-u]'));
  let lastResult: RichResult | null = null;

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
    const ctx = ctxFor();
    let raw: Row[] | RichResult | null = null;
    try {
      raw = compute(ctx);
    } catch {
      raw = null;
    }
    const res: RichResult | null = Array.isArray(raw) ? { rows: raw } : raw;
    if (!res || !res.rows || res.rows.length === 0) {
      lastResult = null;
      out.innerHTML =
        '<p class="py-8 text-center font-mono text-xs text-muted">Enter valid measurements to calculate project specs.</p>';
      return;
    }
    lastResult = res;

    const primary = res.rows.filter((r) => r.primary);
    const rest = res.rows.filter((r) => !r.primary);

    const tiersHtml = res.tiers
      ? `<div class="mt-3">
          <div class="mb-1.5 font-mono text-[10px] font-semibold tracking-wider text-muted uppercase">${esc(res.tiers.heading ?? '2026 US estimated cost range')}</div>
          <div class="grid grid-cols-3 gap-1.5">
            ${[
              { def: 'Low', item: res.tiers.low, cls: 'border-rule bg-paper-alt', lbl: 'text-muted', val: 'text-ink' },
              { def: 'Average', item: res.tiers.avg, cls: 'border-rust bg-rust-tint', lbl: 'text-rust font-semibold', val: 'text-rust-dark' },
              { def: 'High', item: res.tiers.high, cls: 'border-rule bg-paper-alt', lbl: 'text-muted', val: 'text-ink' },
            ]
              .map(
                (t) => `<div class="rounded-md border px-2.5 py-2 ${t.cls}">
                  <div class="font-mono text-[10px] font-medium tracking-wider uppercase ${t.lbl}">${esc(t.item.label ?? t.def)}</div>
                  <div class="mt-0.5 font-mono text-sm font-semibold tabular-nums ${t.val}">${esc(t.item.value)}</div>
                  ${t.item.note ? `<div class="mt-0.5 text-[10px] leading-tight text-muted">${esc(t.item.note)}</div>` : ''}
                </div>`,
              )
              .join('')}
          </div>
        </div>`
      : '';

    const compareHtml = res.compare
      ? `<div class="mt-3">
          ${res.compare.heading ? `<div class="mb-1.5 font-mono text-[10px] font-semibold tracking-wider text-muted uppercase">${esc(res.compare.heading)}</div>` : ''}
          <div class="overflow-x-auto border-y border-rule bg-surface">
            <table class="w-full border-collapse text-left text-xs">
              <thead class="bg-paper-thead font-mono text-[10px] tracking-wider text-ink uppercase">
                <tr>
                  <th class="border-b border-rule px-2.5 py-2 font-semibold">${esc(res.compare.headers[0])}</th>
                  <th class="border-b border-rule px-2.5 py-2 text-right font-semibold">${esc(res.compare.headers[1])}</th>
                  <th class="border-b border-rule px-2.5 py-2 text-right font-semibold">${esc(res.compare.headers[2])}</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-rule">
                ${res.compare.rows
                  .map(
                    (r) => `<tr class="${r.highlight ? 'bg-rust-tint font-semibold text-ink' : ''}">
                      <td class="px-2.5 py-2 text-ink-2">${esc(r.label)}</td>
                      <td class="px-2.5 py-2 text-right font-mono tabular-nums">${esc(r.colA)}</td>
                      <td class="px-2.5 py-2 text-right font-mono tabular-nums">${esc(r.colB)}</td>
                    </tr>`,
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
          ${res.compare.verdict ? `<p class="mt-2.5 rounded-r border-l-2 border-blueprint bg-blueprint-tint px-3 py-2 text-xs leading-snug font-medium text-ink">${esc(res.compare.verdict)}</p>` : ''}
        </div>`
      : '';

    const TONE_CLASS: Record<BreakdownSegment['tone'], string> = {
      blueprint: 'bg-blueprint',
      rust: 'bg-rust',
      slate: 'bg-muted',
    };

    const breakdownTotal = res.breakdown
      ? res.breakdown.segments.reduce((sum, s) => sum + Math.max(0, s.amount), 0)
      : 0;

    const breakdownHtml =
      res.breakdown && res.breakdown.segments.length > 0 && breakdownTotal > 0
        ? `<div class="mt-3 border-t border-rule pt-3">
            ${res.breakdown.heading ? `<div class="mb-2 font-mono text-[10px] font-semibold tracking-wider text-muted uppercase">${esc(res.breakdown.heading)}</div>` : ''}
            <div class="flex h-2.5 w-full overflow-hidden rounded-sm bg-paper-thead ring-1 ring-rule" role="img" aria-label="${esc(res.breakdown.heading ?? 'Cost breakdown')}">
              ${res.breakdown.segments
                .map((seg) => {
                  const pct = (Math.max(0, seg.amount) / breakdownTotal) * 100;
                  return `<div style="width:${pct.toFixed(2)}%" class="h-full ${TONE_CLASS[seg.tone]} transition-[width] duration-150"></div>`;
                })
                .join('')}
            </div>
            <ul class="mt-2.5 space-y-1.5 text-xs">
              ${res.breakdown.segments
                .map((seg) => {
                  const pct = (Math.max(0, seg.amount) / breakdownTotal) * 100;
                  const pctStr = pct > 0 && pct < 1 ? '<1%' : `${Math.round(pct)}%`;
                  return `<li class="flex items-center justify-between gap-2">
                    <span class="flex items-center gap-1.5 text-ink-2">
                      <span class="inline-block h-2 w-2 shrink-0 rounded-[2px] ${TONE_CLASS[seg.tone]}" aria-hidden="true"></span>
                      <span>${esc(seg.label)}</span>
                    </span>
                    <span class="font-mono font-medium text-ink tabular-nums">${esc(res.breakdown!.usd ? ctx.usd(seg.amount) : ctx.money(seg.amount))} <span class="text-muted">(${pctStr})</span></span>
                  </li>`;
                })
                .join('')}
            </ul>
          </div>`
        : '';

    const primaryGridCols = primary.length === 1 ? 'grid-cols-1' : 'grid-cols-2';

    out.innerHTML = `
      <div class="grid ${primaryGridCols} gap-2">
        ${primary
          .map(
            (r, idx) => `<div class="rounded-md bg-blueprint px-3.5 py-3 text-white ${primary.length >= 3 && primary.length % 2 === 1 && idx === 0 ? 'col-span-2' : ''}">
              <div class="font-mono text-[10px] font-semibold tracking-wider text-white/75 uppercase">${esc(r.label)}</div>
              <div class="mt-1 font-mono text-xl font-semibold tracking-tight tabular-nums sm:text-2xl">${esc(r.value)}</div>
              ${r.note ? `<div class="mt-0.5 text-[11px] leading-snug text-white/75">${esc(r.note)}</div>` : ''}
            </div>`,
          )
          .join('')}
      </div>
      ${tiersHtml}
      ${compareHtml}
      ${
        rest.length
          ? `<dl class="mt-3 divide-y divide-rule border-t border-rule text-sm">
          ${rest
            .map(
              (r) => `<div class="flex items-baseline justify-between gap-3 ${r.total ? '-mx-1.5 rounded bg-paper-alt px-2 py-2.5 font-semibold text-ink' : 'py-2'}">
                <dt class="${r.total ? '' : 'text-ink-2'}">${esc(r.label)}${r.note ? ` <span class="block text-[11px] font-normal text-muted sm:inline">${esc(r.note)}</span>` : ''}</dt>
                <dd class="shrink-0 text-right font-mono tabular-nums ${r.total ? 'text-base font-semibold text-rust-dark' : 'font-medium text-ink'}">${esc(r.value)}</dd>
              </div>`,
            )
            .join('')}
        </dl>`
          : ''
      }
      ${breakdownHtml}`;
  };

  const buildSpecSummary = (): string => {
    const title = document.querySelector('h1')?.textContent?.trim() || 'MaterialCost Estimate';
    const lines: string[] = [title, '='.repeat(Math.min(title.length, 48))];

    const inputLines: string[] = [];
    const seenRadios = new Set<string>();
    Array.from(form.elements).forEach((node) => {
      if (!(node instanceof HTMLInputElement || node instanceof HTMLSelectElement)) return;
      if (!node.name || node.name === 'mc-units' || node.name === 'mc-currency' || node.disabled) return;
      if (node.closest('[data-tab].hidden')) return;

      if (node instanceof HTMLInputElement && node.type === 'radio') {
        if (seenRadios.has(node.name) || !node.checked) return;
        seenRadios.add(node.name);
        const legend = node.closest('fieldset')?.querySelector('legend')?.textContent?.trim() || node.name;
        const lbl = node.closest('label')?.textContent?.trim() || node.value;
        inputLines.push(`- ${legend}: ${lbl}`);
        return;
      }

      if (node instanceof HTMLInputElement && node.type === 'checkbox') {
        const lbl = node.closest('label')?.textContent?.trim() || node.name;
        inputLines.push(`- ${lbl}: ${node.checked ? 'Yes' : 'No'}`);
        return;
      }

      const labelEl = form.querySelector<HTMLLabelElement>(`label[for="${node.id}"]`);
      const label = labelEl?.textContent?.trim() || node.name;
      if (node instanceof HTMLSelectElement) {
        const optText = node.options[node.selectedIndex]?.textContent?.trim() || node.value;
        inputLines.push(`- ${label}: ${optText}`);
      } else {
        const k = node.dataset.u as Kind | undefined;
        const unitStr = k && KINDS[k] ? ` ${prefs.units === 'metric' ? KINDS[k].met : KINDS[k].imp}` : '';
        const prefix = node.previousElementSibling?.hasAttribute('data-cur') ? CURRENCY_SYMBOL[prefs.currency] : '';
        inputLines.push(`- ${label}: ${prefix}${node.value}${unitStr}`);
      }
    });

    if (inputLines.length) {
      lines.push('', 'INPUTS:', ...inputLines);
    }

    if (lastResult) {
      lines.push('', 'ESTIMATED PROJECT SPECS:');
      lastResult.rows.forEach((r) => {
        lines.push(`- ${r.label}: ${r.value}${r.note ? ` (${r.note})` : ''}`);
      });
      if (lastResult.tiers) {
        const t = lastResult.tiers;
        lines.push(
          '',
          `${t.heading ?? 'COST RANGE'}:`,
          `- ${t.low.label ?? 'Low'}: ${t.low.value}`,
          `- ${t.avg.label ?? 'Average'}: ${t.avg.value}`,
          `- ${t.high.label ?? 'High'}: ${t.high.value}`,
        );
      }
      if (lastResult.compare) {
        const cmp = lastResult.compare;
        lines.push('', `${cmp.heading ?? 'COMPARISON'} (${cmp.headers[1]} vs ${cmp.headers[2]}):`);
        cmp.rows.forEach((r) => {
          lines.push(`- ${r.label}: ${r.colA} vs ${r.colB}`);
        });
        if (cmp.verdict) lines.push(`Note: ${cmp.verdict}`);
      }
    }

    lines.push('', 'Source: https://materialcost.app (Planning estimate only)');
    return lines.join('\n');
  };

  const copyBtn = document.querySelector<HTMLButtonElement>('[data-copy-specs]');
  let copyTimer: number | undefined;
  copyBtn?.addEventListener('click', async () => {
    const ok = await copyText(buildSpecSummary());
    if (!ok || !copyBtn) return;
    window.clearTimeout(copyTimer);
    copyBtn.textContent = 'Copied!';
    copyBtn.classList.add('border-rust', 'bg-rust-tint', 'text-rust');
    copyTimer = window.setTimeout(() => {
      copyBtn.textContent = 'Copy Specs';
      copyBtn.classList.remove('border-rust', 'bg-rust-tint', 'text-rust');
    }, 1800);
  });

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
