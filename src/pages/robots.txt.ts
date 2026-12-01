import type { APIRoute } from 'astro';
import { absUrl } from '../config/site';

/**
 * Generated at build time → dist/robots.txt.
 * Generated (rather than a static public/robots.txt) so the absolute Sitemap
 * URL follows SITE_URL automatically when the domain changes.
 */
export const GET: APIRoute = () => {
  const body = `# robots.txt for ${absUrl('/')}
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Mediapartners-Google
Allow: /

User-agent: AdsBot-Google
Allow: /

User-agent: *
Allow: /
Disallow: /404/

Sitemap: ${absUrl('/sitemap-index.xml')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
