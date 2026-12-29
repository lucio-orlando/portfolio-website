import { test as plain } from '@playwright/test';
import { test, expect, visit, LANGS } from './page';

const SITE = 'https://lucio-orlando.ch';

test('robots.txt leads to a sitemap with every language', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  expect(robots).not.toMatch(/Disallow: \//);
  const map = await (await request.get('/sitemap.xml')).text();
  expect([...map.matchAll(/<loc>([^<]+)/g)].map((m) => m[1]).sort()).toEqual(LANGS.map((l) => SITE + l.path).sort());
});

for (const { lang, path } of LANGS) {
  test(`${lang}: search engines and shared links get what they need`, async ({ page, request }) => {
    await visit(page, path);
    expect((await page.title()).length).toBeLessThanOrEqual(60);
    const description = await page.locator('meta[name=description]').getAttribute('content');
    expect(description!.length).toBeGreaterThan(100);
    expect(description!.length).toBeLessThanOrEqual(165);
    await expect(page.locator('h1')).toHaveCount(1);
    const about = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
    const person = about['@graph'].find((x: { '@type': string }) => x['@type'] === 'Person');
    expect(person).toMatchObject({ name: 'Lucio Orlando', url: `${SITE}/` });
    expect(person.sameAs).toHaveLength(3);
    /* everything named in the head is really there */
    const own = await page.evaluate(() => [...document.head.querySelectorAll('link[rel~=icon],link[rel=apple-touch-icon],link[rel=preload],meta[property="og:image"]')].map((e) => e.getAttribute('href') ?? e.getAttribute('content')!));
    for (const address of [...own, person.image]) expect((await request.get(address.replace(SITE, ''))).status(), address).toBe(200);
  });

  test.describe(`${lang} without scripts`, () => {
    test.use({ javaScriptEnabled: false });
    test('every text can be read and nothing lies on top of something else', async ({ page }) => {
      await page.goto(path);
      for (const text of await page.locator('.steps > div, h1, #sub, #index').all()) await expect(text).toHaveCSS('opacity', '1');
      await expect(page.locator('#frame0 img')).toBeVisible();
      const boxes = await Promise.all((await page.locator('#frame0, h1, #sub, #index, .steps > div').all()).map(async (e) => (await e.boundingBox())!));
      boxes.forEach((a, i) => boxes.slice(i + 1).forEach((b) => {
        const over = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x) > 1 && Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y) > 1;
        expect(over).toBe(false);
      }));
    });
  });
}

plain('an unknown address gets a page in the right language', async ({ page }) => {
  for (const [path, lang, start] of [['/nothing', 'en', '/'], ['/de/nothing', 'de', '/de/'], ['/es/nothing/more', 'es', '/es/']]) {
    expect((await page.goto(path))!.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('h1:visible')).toHaveCount(1);
    await expect(page.locator('a:visible')).toHaveAttribute('href', start);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');
  }
});

test('the keyboard can skip the menu', async ({ page }) => {
  await visit(page, '/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('#content')).toBeFocused();
});

test('screen readers can read every step of a chapter', async ({ page }) => {
  await visit(page, '/');
  for (const chapter of await page.locator('.ch').all())
    await expect(chapter.getByRole('heading', { level: 3 })).toHaveCount(await chapter.locator('.steps > div').count());
});

test('nothing is drawn while nothing moves', async ({ page }) => {
  await page.addInitScript(() => {
    const w = window as unknown as { frames: number }, ask = window.requestAnimationFrame;
    w.frames = 0;
    window.requestAnimationFrame = (f) => ask((t) => { w.frames++; f(t); });
  });
  await visit(page, '/');
  /* frames in the next moment, after moving the page by this much */
  const frames = (by: number) => page.evaluate((top) => new Promise<number>((done) => {
    const w = window as unknown as { frames: number }, before = w.frames;
    window.scrollBy({ top, behavior: 'instant' });
    setTimeout(() => done(w.frames - before), 400);
  }), by);
  await frames(3000);
  await expect.poll(() => frames(0), { timeout: 15_000 }).toBe(0);
  expect(await frames(300)).toBeGreaterThan(0);
});
