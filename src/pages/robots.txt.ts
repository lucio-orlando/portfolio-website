import type { APIRoute } from 'astro';
import { file } from '../paths';

export const GET: APIRoute = ({ site }) => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(file('sitemap.xml'), site).href}\n`);
