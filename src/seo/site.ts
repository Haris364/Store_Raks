/**
 * Single source of truth for the site's canonical origin.
 *
 * Verified from PROJECT_AUDIT.md (live demo audited for this project).
 * Update SITE_URL to the owner-confirmed production domain before final launch,
 * then rebuild: robots.txt, sitemap.xml, index.html canonical/OG, and runtime
 * per-page metadata all follow this value.
 */
export const SITE_URL = 'https://rack-storage-solutions-demo.sohaib-samad26.workers.dev';

/** Clean public routes included in sitemap.xml (legacy .html routes canonicalise to these). */
export const PUBLIC_ROUTES = [
  '/',
  '/shop',
  '/configurator',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
] as const;

export const DEFAULT_OG_IMAGE = `${SITE_URL}/img/warehouse.webp`;

export function buildRobotsTxt(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}

export function buildSitemapXml(lastModified = new Date().toISOString().slice(0, 10)): string {
  const urls = PUBLIC_ROUTES.map(
    (route) =>
      `  <url>\n    <loc>${SITE_URL}${route}</loc>\n    <lastmod>${lastModified}</lastmod>\n  </url>`
  ).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
