import type { Page } from '@playwright/test';
import { test, expect, visit, topOf } from './page';

const click = (page: Page, hash: string) => page.locator(`header a[href="${hash}"]`).click();
/* notes every place the page is at, frame by frame */
const record = (page: Page) => page.evaluate(() => {
  const w = window as unknown as { places: number[] };
  w.places = [];
  const note = () => { if (w.places.at(-1) !== Math.round(scrollY)) w.places.push(Math.round(scrollY)); requestAnimationFrame(note); };
  note();
});
const places = (page: Page) => page.evaluate(() => (window as unknown as { places: number[] }).places);
const arrived = async (page: Page, id: string) => {
  await expect.poll(async () => Math.abs(await topOf(page, id))).toBeLessThanOrEqual(1);
  await expect(page.locator('html')).not.toHaveAttribute('data-slide');
};

test('a menu link goes to its part without passing the ones in between', async ({ page }) => {
  await visit(page, '/');
  await record(page);
  await click(page, '#cv-section');
  await arrived(page, '#cv-section');
  expect(await places(page)).toHaveLength(2);
  await expect(page).toHaveURL(/#cv-section$/);
  await click(page, '#top');
  await arrived(page, '#top');
  expect(await places(page)).toHaveLength(3);
});

test('back and forward return to the same places', async ({ page }) => {
  await visit(page, '/');
  await click(page, '#cv-section');
  await arrived(page, '#cv-section');
  await record(page);
  await page.goBack();
  await arrived(page, '#top');
  await page.goForward();
  await arrived(page, '#cv-section');
  expect((await places(page)).length).toBeLessThanOrEqual(3);
});

test('the last of two quick clicks counts', async ({ page }) => {
  await visit(page, '/');
  await page.evaluate(() => { for (const id of ['#cv-section', '#top', '#cv-section']) document.querySelector<HTMLElement>(`header a[href="${id}"]`)!.click(); });
  await arrived(page, '#cv-section');
  await expect(page).toHaveURL(/#cv-section$/);
});

test('menu links work with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await visit(page, '/');
  await click(page, '#cv-section');
  await arrived(page, '#cv-section');
});

test('every project in the list opens its chapter', async ({ page }) => {
  await visit(page, '/');
  const links = await page.locator('#index a').evaluateAll((all) => all.map((a) => a.getAttribute('href')!));
  for (const hash of links) {
    await page.evaluate((h) => document.querySelector<HTMLElement>(`#index a[href="${h}"]`)!.click(), hash);
    await arrived(page, hash);
    await expect(page.locator(`${hash} .steps > div`).first()).toHaveCSS('opacity', '1');
  }
});
