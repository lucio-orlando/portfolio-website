import type { APIRoute } from 'astro';
import type { Lang } from '../paths';
import { LANGS } from '../i18n';
import { sheetSource } from '../cv/documents';
import { typst } from '../cv/typst';

export const getStaticPaths = () => LANGS.map((l) => ({ params: { lang: l.code } }));
export const GET: APIRoute = ({ params }) => {
  const lang = params.lang as Lang;
  return new Response(typst('sheet', 'svg', lang, sheetSource(lang)), { headers: { 'Content-Type': 'image/svg+xml' } });
};
