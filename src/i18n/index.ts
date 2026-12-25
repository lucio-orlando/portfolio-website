import type { ProjectId } from '../data/projects';
import type { EntryId } from '../data/profile';
import type { Lang } from '../paths';
import { en, type Texts } from './en';
import { de } from './de';
import { es } from './es';

export const LANGS: { code: Lang; name: string }[] = [{ code: 'de', name: 'Deutsch' }, { code: 'en', name: 'English' }, { code: 'es', name: 'Español' }];
export const TEXTS: Record<Lang, Texts> = { en, de, es };

/* the same texts, looked up by id. When a project or a CV entry has no texts yet, the type check stops at the line below. */
export interface ProjectText { line: string; about: string; links?: readonly (readonly [text: string, address: string])[]; steps: readonly (readonly [title: string, text: string])[] }
export interface EntryText { title: string; org?: string; points: readonly string[] }
export const projectTexts = (t: Texts): Record<ProjectId, ProjectText> => t.projects;
export const entryTexts = (t: Texts): Record<EntryId, EntryText> => t.cv.entries;
