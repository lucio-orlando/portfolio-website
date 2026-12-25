/* Addresses: English at the start, the others in their own folder. They also work when the site is not at the top of a domain. */
export type Lang = 'en' | 'de' | 'es';
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const file = (path: string) => `${base}/${path}`;
export const home = (lang: Lang) => file(lang === 'en' ? '' : `${lang}/`);
/* both are made by typst during the build, see src/cv */
export const sheetFile = (lang: Lang) => file(`cv-sheet-${lang}.svg`);
export const cvFile = (lang: Lang) => file(`lucio-orlando-cv-${lang}.pdf`);
