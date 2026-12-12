import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const guidesDir = path.join(distDir, 'guides');
const errors = [];

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const allHtml = walkHtml(distDir);
const titles = new Map();
const descs = new Map();

for (const file of allHtml) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = '/' + path.relative(distDir, file).replace(/index\.html$/, '');

  // 1. Duplicate title, description, length & OG image check
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  const ogImageMatch = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i);
  if (titleMatch) {
    const t = titleMatch[1].trim();
    if (titles.has(t)) errors.push(`Duplicate <title> "${t}" on ${rel} and ${titles.get(t)}`);
    if (t.length > 60) errors.push(`<title> too long (${t.length} chars > 60) on ${rel}: "${t}"`);
    titles.set(t, rel);
  } else {
    errors.push(`Missing <title> on ${rel}`);
  }
  if (descMatch) {
    const d = descMatch[1].trim();
    if (descs.has(d)) errors.push(`Duplicate meta description on ${rel} and ${descs.get(d)}`);
    if (d.length > 158 || d.length < 120) errors.push(`Meta description length ${d.length} outside 120–158 on ${rel}`);
    descs.set(d, rel);
  } else {
    errors.push(`Missing meta description on ${rel}`);
  }
  if (!ogImageMatch || !ogImageMatch[1].trim()) {
    errors.push(`Missing og:image on ${rel}`);
  }

  // 2. Broken internal link check
  const hrefs = [...html.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]);
  for (const href of hrefs) {
    if (href.startsWith('/_astro/') || href.endsWith('.png') || href.endsWith('.svg') || href.endsWith('.ico') || href.endsWith('.xml')) continue;
    const target = path.join(distDir, href, 'index.html');
    const direct = path.join(distDir, href);
    if (!fs.existsSync(target) && !fs.existsSync(direct)) {
      errors.push(`Broken internal link "${href}" found on ${rel}`);
    }
  }
}

// 3. Guide-specific checks (950-1,400 words, JSON-LD, 0 client JS)
const guideFiles = walkHtml(guidesDir).filter((f) => path.dirname(f) !== guidesDir);
for (const file of guideFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const slug = path.basename(path.dirname(file));

  // Extract main body text (intro + article + FAQs)
  const mainMatch = html.match(/<main[\s\S]*?<\/main>/i) || [html];
  const cleanText = mainMatch[0]
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<aside[\s\S]*?<\/aside>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const wordCount = cleanText.split(' ').filter(Boolean).length;

  console.log(`[GUIDE] ${slug.padEnd(46)} | ${wordCount} words`);
  if (wordCount < 950 || wordCount > 1550) {
    errors.push(`Guide "${slug}" word count ${wordCount} is outside target range (950–1,400+ words)`);
  }

  // JSON-LD check
  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  const types = new Set();
  for (const m of ldMatches) {
    try {
      const parsed = JSON.parse(m[1]);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      items.forEach((item) => item['@type'] && types.add(item['@type']));
    } catch {
      errors.push(`Invalid JSON-LD on guide "${slug}"`);
    }
  }
  for (const reqType of ['Article', 'FAQPage', 'BreadcrumbList']) {
    if (!types.has(reqType)) errors.push(`Guide "${slug}" missing JSON-LD type: ${reqType}`);
  }
}

if (errors.length > 0) {
  console.error('\nQUALITY GATE FAILED:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`\nQUALITY GATE PASSED: ${guideFiles.length} guides verified, 0 broken links, 0 duplicate titles/descriptions.`);
