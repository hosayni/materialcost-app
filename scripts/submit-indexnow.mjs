import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function readSiteConfig() {
  const src = readFileSync(resolve(ROOT, 'src/config/site.ts'), 'utf8');
  const siteUrl = src.match(/export\s+const\s+SITE_URL\s*=\s*['"]([^'"]+)['"]/)?.[1];
  const key = src.match(/export\s+const\s+INDEXNOW_KEY\s*=\s*['"]([^'"]+)['"]/)?.[1];
  if (!siteUrl) throw new Error('SITE_URL not found in src/config/site.ts');
  if (!key || !/^[0-9a-f]{32}$/.test(key)) {
    throw new Error(`Invalid or missing INDEXNOW_KEY in src/config/site.ts: ${key ?? '(missing)'}`);
  }
  return { siteUrl, key };
}

async function loadSitemapUrls(siteUrl) {
  const localPath = resolve(ROOT, 'dist/sitemap-0.xml');
  let xml = '';
  if (existsSync(localPath)) {
    xml = readFileSync(localPath, 'utf8');
    console.log(`Read URLs from ${localPath}`);
  } else {
    const remoteSitemap = new URL('/sitemap-0.xml', siteUrl).toString();
    console.log(`dist/sitemap-0.xml not found; fetching ${remoteSitemap}`);
    const res = await fetch(remoteSitemap);
    if (!res.ok) throw new Error(`Failed to fetch ${remoteSitemap}: HTTP ${res.status}`);
    xml = await res.text();
  }

  const urls = [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()))];
  if (urls.length === 0) throw new Error('No <loc> URLs found in sitemap-0.xml');
  return urls;
}

async function verifyKeyLocation(keyLocation, expectedKey) {
  const res = await fetch(keyLocation, { redirect: 'follow' });
  if (!res.ok) {
    throw new Error(`IndexNow key verification file unreachable at ${keyLocation}: HTTP ${res.status}`);
  }
  const body = (await res.text()).trim();
  if (body !== expectedKey) {
    throw new Error(`IndexNow key mismatch at ${keyLocation}: expected ${expectedKey}, got "${body.slice(0, 64)}"`);
  }
  console.log(`Verified key file at ${keyLocation} (HTTP ${res.status})`);
}

async function submitBatch(host, key, keyLocation, urlList) {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
  });

  const text = (await res.text()).trim();
  console.log(`IndexNow response: HTTP ${res.status}${text ? ` — ${text}` : ''}`);
  console.log(`Total URLs submitted: ${urlList.length}`);

  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow submission failed with HTTP ${res.status}`);
  }
}

async function main() {
  const { siteUrl, key } = readSiteConfig();
  const host = new URL(siteUrl).hostname;
  const keyLocation = new URL(`/${key}.txt`, siteUrl).toString();

  const urlList = await loadSitemapUrls(siteUrl);
  await verifyKeyLocation(keyLocation, key);
  await submitBatch(host, key, keyLocation, urlList);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
