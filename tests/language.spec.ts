import { test, expect, visit, ready, bringTo, topOf } from './page';

const to = (page: import('@playwright/test').Page, lang: string) => page.locator(`.lang [lang=${lang}]`).click();

test('the switch keeps the place on the page', async ({ page }) => {
  await visit(page, '/');
  await bringTo(page, '#cv-3', 250);
  const before = await topOf(page, '#cv-3');
  for (const [lang, path] of [['de', '/de/'], ['es', '/es/'], ['en', '/']]) {
    await to(page, lang);
    await page.waitForURL(path);
    await ready(page);
    expect(Math.abs((await topOf(page, '#cv-3')) - before), lang).toBeLessThanOrEqual(2);
  }
});

test('the back button brings the page back without the curtain', async ({ page }) => {
  await visit(page, '/');
  await to(page, 'es');
  await page.waitForURL('/es/');
  await ready(page);
  await page.goBack();
  await page.waitForURL('/');
  await ready(page);
  await expect(page.locator('.lang')).toHaveAttribute('data-on', 'en');
});

test('the switch works with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await visit(page, '/es/');
  await bringTo(page, '#cv-3', 250);
  await to(page, 'de');
  await page.waitForURL('/de/');
  await ready(page);
  expect(Math.abs((await topOf(page, '#cv-3')) - 250)).toBeLessThanOrEqual(2);
});

for (const [locale, path] of [['de-CH', '/de/'], ['es-MX', '/es/'], ['fr-FR', '/']]) {
  test.describe(`browser in ${locale}`, () => {
    test.use({ locale });
    test(`starts at ${path} and remembers another choice`, async ({ page }) => {
      await page.goto('/');
      await page.waitForURL(path);
      await ready(page);
      const other = path === '/' ? ['de', '/de/'] : ['en', '/'];
      await to(page, other[0]);
      await page.waitForURL(other[1]);
      await ready(page);
      await page.goto('/');
      await page.waitForURL(other[1]);
      await ready(page);
    });
  });
}

test('?lang= opens a language and keeps the part of the page', async ({ page }) => {
  await page.goto('/?lang=es#cv-section');
  await page.waitForURL('/es/#cv-section');
  await ready(page);
  await expect(page.locator('#cv-section h2').first()).toBeInViewport();
});
