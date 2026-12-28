/* YOUR CV AND THE WORLD TRIP: dates, names and places. The page and the three PDFs are both made from it. The texts are in src/i18n, under the same id.
   from and to are year.month; leave to out for "until now". lane decides the row in the timeline: work, study or away. */
import type { Color } from './projects';
import type { en } from '../i18n/en';

export type EntryId = keyof typeof en.cv.entries;
export type Country = keyof typeof en.countries;
type Level = keyof typeof en.cv.levels;
export interface Entry { id: EntryId; from: number; to?: number; lane: keyof typeof en.cv.lanes; org?: string }

export const LINKS = {
  web: 'https://lucio-orlando.ch',
  github: 'https://github.com/lucio-orlando',
  linkedin: 'https://www.linkedin.com/in/lucio-orlando-5176291b1/',
  instagram: 'https://www.instagram.com/lucio_orlando01/',
};

export const CV: {
  portrait: number; groups: { id: keyof typeof en.cv.groups; entries: Entry[] }[];
  skills: [level: Level, names: string[]][]; languages: [name: keyof typeof en.pdf.languages, level: Level][];
} = {
  portrait: 0,
  groups: [
    { id: 'experience', entries: [
      { id: 'itprint', from: 2025.08, lane: 'work', org: 'ITPrint Solutions GmbH' },
      { id: 'worldtrip', from: 2025.08, to: 2026.08, lane: 'away' },
      { id: 'developer', from: 2023.08, to: 2025.07, lane: 'work', org: 'HL Informatik GmbH' },
      { id: 'asia', from: 2023.05, to: 2023.07, lane: 'away' },
      { id: 'army', from: 2022.07, to: 2023.04, lane: 'away' },
      { id: 'junior', from: 2021.08, to: 2022.06, lane: 'work', org: 'HL Informatik GmbH' },
      { id: 'apprenticeship', from: 2017.08, to: 2021.07, lane: 'work', org: 'HL Informatik GmbH' },
    ] },
    { id: 'education', entries: [
      { id: 'bachelor', from: 2023.09, to: 2027.08, lane: 'study', org: 'Fachhochschule Nordwestschweiz FHNW' },
      { id: 'divemaster', from: 2024.07, to: 2024.09, lane: 'study', org: 'Black Turtle Dive' },
      { id: 'berufsmatura', from: 2017.08, to: 2021.07, lane: 'study', org: 'Berufsfachschule BBB' },
    ] },
  ],
  skills: [
    ['expert', ['PHP', 'TypeScript', 'React', 'NestJS', 'Prisma', 'Git', 'HTML5', 'CSS3']],
    ['advanced', ['Laminas', 'Symfony', 'Angular', 'JavaScript', 'PostgreSQL', 'MySQL', 'Docker', 'Nginx', 'Stripe API']],
  ],
  languages: [['Deutsch', 'native'], ['Español', 'fluent'], ['English', 'fluent'], ['Italiano', 'good']],
};

/* views: one per step. view is the middle of the map (longitude, latitude) and how many degrees wide it is; until is the last stop reached in this step.
   stops: name, longitude, latitude, and "es" where people speak Spanish. home is not counted. */
export const TRIP: {
  id: 'trip'; color: Color; portrait: number; scene: 'map';
  views: { view: [number, number, number]; until: Country }[];
  stops: [name: Country, longitude: number, latitude: number, kind?: 'es' | 'home'][];
} = {
  id: 'trip', color: 'sky', portrait: 3, scene: 'map',
  views: [
    { view: [-90, 16, 46], until: 'Guatemala' },
    { view: [-89, 15, 30], until: 'Costa Rica' },
    { view: [122, 26, 84], until: 'Japan' },
    { view: [14, 14, 300], until: 'Egypt' },
  ],
  stops: [
    ['Guatemala', -90.5, 14.6, 'es'],
    ['Honduras', -86.9, 15.4, 'es'],
    ['El Salvador', -89.0, 13.6, 'es'],
    ['Mexico', -97.5, 18.6, 'es'],
    ['Nicaragua', -85.6, 12.2, 'es'],
    ['Costa Rica', -84.1, 9.9, 'es'],
    ['United Kingdom', -.1, 51.5],
    ['Switzerland', 8.2, 47.1, 'home'],
    ['Italy', 12.5, 42.2],
    ['Sri Lanka', 80.6, 7.4],
    ['Japan', 138.2, 35.9],
    ['Argentina', -64, -34.6, 'es'],
    ['Colombia', -74.3, 4.8, 'es'],
    ['Switzerland', 8.2, 47.1, 'home'],
    ['Vietnam', 107.6, 15.6],
    ['Cambodia', 104.7, 12.3],
    ['Thailand', 100.8, 14.6],
    ['Indonesia', 115.2, -8.5],
    ['Egypt', 32.8, 27.2],
  ],
};
