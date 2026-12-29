/* The addresses for search engines: every language, how they belong together, and the portrait. */
import type { APIRoute } from 'astro';
import { file, home } from '../paths';
import { LANGS } from '../i18n';
import { PORTRAITS } from '../data/projects';

export const GET: APIRoute = ({ site }) => {
  const full = (path: string) => new URL(path, site).href;
  const others = [...LANGS.map((l) => [l.code, home(l.code)]), ['x-default', home('en')]]
    .map(([lang, path]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${full(path)}"/>`).join('\n');
  const pages = LANGS.map((l) => `  <url>
    <loc>${full(home(l.code))}</loc>
${others}
    <image:image><image:loc>${full(file(PORTRAITS[0].src))}</image:loc></image:image>
  </url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages}
</urlset>
`, { headers: { 'Content-Type': 'application/xml' } });
};
