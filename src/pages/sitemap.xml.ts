import type { APIRoute } from 'astro';
import { LANGS, ROUTES, type RouteKey } from '../i18n/routes';
import { SITE_URL } from '../data/site';

/**
 * Hand-built so that, when more than one language is published, every URL
 * carries its language alternates (xhtml:link hreflang) — the languages use
 * different slugs, which the stock sitemap integration can't pair.
 */
const PRIORITY: Partial<Record<RouteKey, string>> = { home: '1.0', projects: '0.9', contact: '0.9', about: '0.8', services: '0.8' };

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const urls = (Object.keys(ROUTES) as RouteKey[]).flatMap((key) =>
    LANGS.map((lang) => {
      const alts =
        LANGS.length < 2
          ? ''
          : [...LANGS.map((l) => `${SITE_URL}${ROUTES[key][l]}|${l}`), `${SITE_URL}${ROUTES[key].en}|x-default`]
              .map((s) => {
                const [href, hreflang] = s.split('|');
                return `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>\n`;
              })
              .join('');
      return `  <url>\n    <loc>${SITE_URL}${ROUTES[key][lang]}</loc>\n${alts}    <lastmod>${today}</lastmod>\n    <priority>${PRIORITY[key] ?? '0.7'}</priority>\n  </url>`;
    }),
  );
  const ns = LANGS.length < 2 ? '' : ' xmlns:xhtml="http://www.w3.org/1999/xhtml"';
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${ns}>\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
