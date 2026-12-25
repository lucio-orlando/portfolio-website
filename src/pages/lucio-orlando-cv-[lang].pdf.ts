import type { APIRoute } from 'astro';
import type { Lang } from '../paths';
import { LANGS } from '../i18n';
import { cvData } from '../cv/documents';
import { typst } from '../cv/typst';

export const getStaticPaths = () => LANGS.map((l) => ({ params: { lang: l.code } }));
export const GET: APIRoute = ({ params }) => {
  const lang = params.lang as Lang;
  return new Response(typst('pdf', 'pdf', lang, JSON.stringify(cvData(lang))), { headers: { 'Content-Type': 'application/pdf' } });
};
