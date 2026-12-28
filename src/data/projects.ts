/* THE PROJECTS: everything that is the same in every language. The texts are in src/i18n (en.ts, de.ts, es.ts), under the same id.

   To add a project
   1. copy the empty example at the bottom into the list and fill it in
   2. put its pictures into public/
   3. write its texts in en.ts, de.ts and es.ts, in the part "projects"
   "pnpm build" stops and names whatever is missing. The menu, the list at the start, the chapter and its animation are made from it.

   id        short name for the link, small letters and hyphens
   name      the title. title is only for a long name: \u00AD marks where it may break
   color     petrol, coral, mint, sky, night or peach
   portrait  which portrait to show in this chapter: 0 is the first one in the list below
   pictures  one per step, 3 to 6. A step without a picture of its own keeps the one before.
             zoom is the part to go close to, as [left, top, width, height] from 0 to 1: two steps with the same picture
             and another zoom make the camera move inside that picture.
   scene     only for the projects with their own animation (see src/scripts/scenes.js)
   at        goes with scene: which moment of that animation each step stops at */

export type Color = 'petrol' | 'coral' | 'mint' | 'sky' | 'night' | 'peach';
export interface Picture { image?: string; zoom?: readonly [number, number, number, number] }
export interface Project {
  id: string; name: string; title?: string; color: Color; portrait: number;
  scene?: 'booking' | 'typeset' | 'split' | 'week'; at?: readonly number[]; pictures?: readonly Picture[];
}

const projects = [
  { id: 'divepilot', name: 'DivePilot', color: 'petrol', portrait: 1, scene: 'booking', at: [0, 1, 3, 5, 6, 7] },
  { id: 'typst', name: 'typst-swiss', color: 'coral', portrait: 0, scene: 'typeset', at: [0, 2, 3, 5] },
  { id: 'rappen', name: 'Rappenspalter', title: 'Rappen\u00ADspalter', color: 'mint', portrait: 2, scene: 'split', at: [0, 2, 3, 4] },
  { id: 'tellerwoche', name: 'Tellerwoche', title: 'Teller\u00ADwoche', color: 'night', portrait: 0, scene: 'week', at: [0, 1, 2, 3] },
  /* COPY FROM HERE, and remove the two comment marks
  { id: 'my-project', name: 'My project', color: 'sky', portrait: 3, pictures: [
    { image: 'my-project-1.webp' },
    { image: 'my-project-1.webp', zoom: [0, 0, .5, .5] },
    { image: 'my-project-phone.webp' },
  ] },
  TO HERE */
] as const satisfies readonly Project[];

export type ProjectId = (typeof projects)[number]['id'];
export const PROJECTS: readonly (Project & { id: ProjectId })[] = projects;

/* THE PORTRAITS. x and y say where the middle of the face is, size how tall the head is, all from 0 to 1 of the picture.
   With one portrait the page simply keeps that one; with more, it changes between them. */
export const PORTRAITS=[
  {src:'portrait-1.webp', x:.591, y:.477, size:.51},   /* laughing, in colour */
  {src:'portrait-2.webp', x:.589, y:.463, size:.5},    /* smiling, black and white */
  {src:'portrait-3.webp', x:.589, y:.463, size:.5},    /* smiling, in colour */
  {src:'portrait-4.webp', x:.591, y:.477, size:.51},   /* laughing, black and white */
];
export const PORTRAIT_NOTE=false;   /* true shows the demo note and keeps the page offline; for photos that are not your own */
export const PORTRAIT_END=1, PORTRAIT_HELLO=3;   /* at the end of the page, and when someone points at "Write to me" */
