/* What goes into the CV documents: facts from src/data/profile.ts, texts from src/i18n. */
import type { Lang } from '../paths';
import { TEXTS, entryTexts } from '../i18n';
import { CV, LINKS, TRIP, type Entry, type EntryId } from '../data/profile';

const month = (v: number) => `${String(Math.round((v % 1) * 100)).padStart(2, '0')}/${Math.floor(v)}`;
const dates = (e: Entry, now: string) => `${month(e.from)} – ${e.to ? month(e.to) : now}`;

/* the full CV for the PDF */
export function cvData(lang: Lang) {
  const t = TEXTS[lang], pdf = t.pdf, texts = entryTexts(t);
  const titles: Partial<Record<EntryId, string>> = pdf.titles, points: Partial<Record<EntryId, readonly string[]>> = pdf.points;
  const countries = TRIP.stops.filter(([, , , kind]) => kind !== 'home').map(([name]) => t.countries[name]).join(', ');
  const entry = (e: Entry) => ({
    date: dates(e, t.cv.now),
    title: titles[e.id] ?? texts[e.id].title,
    org: e.id === 'worldtrip' ? countries : e.org ?? texts[e.id].org,
    ...(points[e.id] && { bullets: points[e.id] }),
  });
  return {
    name: 'Lucio Orlando',
    role: texts.itprint.title,
    contact: { Web: LINKS.web, GitHub: LINKS.github, LinkedIn: LINKS.linkedin, [pdf.nationality[0]]: pdf.nationality[1] },
    profile: pdf.profile,
    sections: [
      ...CV.groups.map((g) => ({ title: pdf.sections[g.id], entries: g.entries.map(entry) })),
      { title: pdf.sections.skills, entries: CV.skills.map(([level, names]) => ({ label: t.cv.levels[level], text: names.join(', ') })) },
      { title: pdf.sections.languages, entries: CV.languages.map(([name, level]) => ({ label: pdf.languages[name], text: t.cv.levels[level] })) },
      { title: pdf.sections.hobbies, entries: [{ text: pdf.hobbies }] },
      { title: pdf.sections.references, entries: [{ text: pdf.references }] },
    ],
  };
}

/* The shortened CV: plain text as I would type it. The page shows this text, and typst-swiss sets the sheet from it. */
const LEFT_OUT = ['HTML5', 'CSS3', 'Laminas', 'JavaScript', 'Stripe API'];
export function sheetSource(lang: Lang) {
  const t = TEXTS[lang], { pdf, sheet } = t, texts = entryTexts(t);
  const titles: Partial<Record<EntryId, string>> = { ...pdf.titles, apprenticeship: sheet.apprenticeship, berufsmatura: texts.berufsmatura.title };
  const points: Partial<Record<EntryId, readonly string[]>> = sheet.points;
  const entry = (e: Entry) => [
    `      - date: ${dates(e, t.cv.now)}`,
    `        title: ${titles[e.id] ?? texts[e.id].title}`,
    `        org: ${e.org ?? texts[e.id].org}`,
    ...(points[e.id] ? ['        bullets:', ...points[e.id]!.map((p) => `          - ${p}`)] : []),
  ];
  const skills = (names: string[]) => {
    const list = names.filter((n) => !LEFT_OUT.includes(n)).join(', ');
    return list.length > 46 ? list.replace('PostgreSQL, ', 'PostgreSQL,\n          ') : list;
  };
  return [
    'name: Lucio Orlando',
    `role: ${texts.itprint.title}`,
    'contact:',
    `  Web: ${LINKS.web}`,
    `  GitHub: ${LINKS.github}`,
    `  ${pdf.nationality.join(': ')}`,
    'profile: >-',
    ...sheet.profile.map((line) => `  ${line}`),
    'sections:',
    ...CV.groups.flatMap((g) => [`  - title: ${pdf.sections[g.id]}`, '    entries:', ...g.entries.filter((e) => e.id !== 'asia').flatMap(entry)]),
    `  - title: ${pdf.sections.skills}`,
    '    entries:',
    ...CV.skills.flatMap(([level, names]) => [`      - label: ${t.cv.levels[level]}`, `        text: ${skills(names)}`]),
    `  - title: ${pdf.sections.languages}`,
    '    entries:',
    `      - label: ${sheet.speaks[0]}`,
    `        text: ${sheet.speaks[1]}`,
  ].join('\n');
}
