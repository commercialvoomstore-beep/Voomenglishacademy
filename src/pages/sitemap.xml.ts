import type { APIRoute } from 'astro';
import { routes, route, type RouteKey } from '../i18n/ui';
import { formations, courseHref } from '../data/formations';
import { posts, postHref } from '../data/blog';
import { communes, communeHref } from '../data/communes';

// Plan du site pour les moteurs de recherche, avec les versions FR et EN de chaque page.
export const GET: APIRoute = ({ site }) => {
  const abs = (path: string) => new URL(path, site).href;
  const pairs: { fr: string; en: string; lastmod?: string }[] = [
    ...(Object.keys(routes) as RouteKey[]).map((key) => ({ fr: route(key, 'fr'), en: route(key, 'en') })),
    ...formations.map((f) => ({ fr: courseHref(f, 'fr'), en: courseHref(f, 'en') })),
    ...posts.map((p) => ({ fr: postHref(p, 'fr'), en: postHref(p, 'en'), lastmod: p.date })),
    ...communes.map((c) => ({ fr: communeHref(c, 'fr'), en: communeHref(c, 'en') })),
  ];
  const urls = pairs.flatMap((pair) =>
    (['fr', 'en'] as const).map(
      (lang) => `  <url>
    <loc>${abs(pair[lang])}</loc>${pair.lastmod ? `\n    <lastmod>${pair.lastmod}</lastmod>` : ''}
    <xhtml:link rel="alternate" hreflang="fr" href="${abs(pair.fr)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${abs(pair.en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(pair.fr)}"/>
  </url>`,
    ),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
