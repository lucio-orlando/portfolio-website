/* Who this page is about, in the form search engines read (schema.org). Made from the CV and the project list, so there is nothing to keep up to date here. */
import type { Lang } from '../paths';
import { file, home } from '../paths';
import { TEXTS, projectTexts } from '../i18n';
import { CV, LINKS } from './profile';
import { PORTRAITS, PROJECTS } from './projects';

export function aboutData(lang: Lang, site: URL) {
  const full = (path: string) => new URL(path, site).href, t = TEXTS[lang], texts = projectTexts(t);
  const start = full(home('en')), person = { '@id': `${start}#person` }, here = full(home(lang));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${start}#website`, url: start, name: 'Lucio Orlando', inLanguage: Object.keys(TEXTS), publisher: person },
      { '@type': 'ProfilePage', '@id': `${here}#page`, url: here, name: t.page.title, description: t.page.description, inLanguage: lang, isPartOf: { '@id': `${start}#website` }, mainEntity: person },
      {
        '@type': 'Person', ...person, name: 'Lucio Orlando', givenName: 'Lucio', familyName: 'Orlando', url: start,
        image: full(file(PORTRAITS[0].src)), jobTitle: t.cv.entries.itprint.title, description: t.opening.role,
        sameAs: [LINKS.linkedin, LINKS.github, LINKS.instagram],
        knowsAbout: CV.skills.flatMap(([, names]) => names),
        knowsLanguage: CV.languages.map(([name]) => ({ Deutsch: 'de', Español: 'es', English: 'en', Italiano: 'it' })[name]),
      },
      ...PROJECTS.map((p) => {
        const { line, links = [] } = texts[p.id], code = links.find(([, address]) => address.startsWith('https://github.com/'))?.[1];
        return { '@type': code ? 'SoftwareSourceCode' : 'CreativeWork', name: p.name, description: line, url: links[0]?.[1], ...(code && { codeRepository: code }), creator: person };
      }),
    ],
  };
}
