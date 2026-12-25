import { test as base, expect, type Page } from '@playwright/test';

export { expect };
export const LANGS = [
  { lang: 'en', path: '/', pdf: 'lucio-orlando-cv-en.pdf' },
  { lang: 'de', path: '/de/', pdf: 'lucio-orlando-cv-de.pdf' },
  { lang: 'es', path: '/es/', pdf: 'lucio-orlando-cv-es.pdf' },
] as const;

/* Every test also fails on script errors, on missing files and when the page asks another server for something. */
export const test = base.extend<{ watch: void }>({
  watch: [async ({ page, baseURL }, use) => {
    const wrong: string[] = [];
    page.on('pageerror', (e) => wrong.push(`script error: ${e.message}`));
    page.on('request', (r) => { if (/^https?:/.test(r.url()) && !r.url().startsWith(baseURL!)) wrong.push(`asks another server: ${r.url()}`); });
    page.on('response', (r) => { if (r.status() >= 400) wrong.push(`${r.status()}: ${r.url()}`); });
    await use();
    expect(wrong).toEqual([]);
  }, { auto: true }],
});

/* opens a page and waits until it can be used; English is asked for by name, because / picks the language of the browser */
export async function visit(page: Page, path: string) {
  await page.goto(path);
  await ready(page);
}
export async function ready(page: Page) {
  await expect(page.locator('html')).not.toHaveClass(/wait|arrive/);
  await expect(page.locator('#curtain')).toBeHidden();
}
/* scrolls so that the top of the element is this far below the top of the window */
export const bringTo = (page: Page, selector: string, top: number) =>
  page.evaluate(([s, t]) => window.scrollBy({ top: document.querySelector(s as string)!.getBoundingClientRect().top - (t as number), behavior: 'instant' }), [selector, top] as const);
export const topOf = (page: Page, selector: string) => page.evaluate((s) => document.querySelector(s)!.getBoundingClientRect().top, selector);
