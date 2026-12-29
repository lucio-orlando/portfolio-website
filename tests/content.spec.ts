import { test, expect, visit, LANGS } from './page';

for (const { lang, path, pdf } of LANGS) {
  test.describe(lang, () => {
    test('is a complete page in its language', async ({ page }) => {
      await visit(page, path);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('.lang [aria-current=page]')).toHaveAttribute('lang', lang);
      await expect(page.locator('h1')).toBeVisible();
      for (const l of [...LANGS.map((x) => x.lang), 'x-default']) await expect(page.locator(`link[rel=alternate][hreflang="${l}"]`)).toHaveCount(1);
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', new RegExp(`${path}$`));
      expect(await page.locator('meta[property="og:image"]').getAttribute('content')).toMatch(/^https:/);
    });

    test('has its text without scripts', async ({ request }) => {
      const html = await (await request.get(path)).text();
      expect(html).toContain('DivePilot');
      expect(html.match(/<article/g)?.length).toBeGreaterThanOrEqual(10);
      expect(html).not.toMatch(/undefined|\[object Object\]|NaN/);
    });

    test('shows no private contact details', async ({ request }) => {
      const html = await (await request.get(path)).text();
      expect(html).not.toMatch(/[\w.+-]+@[\w-]+\.[a-z]{2,}/i);
      expect(html).not.toMatch(/\+41|mailto:|tel:/);
    });

    test('nothing sticks out or is cut off', async ({ page }) => {
      await visit(page, path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
      /* the texts of a chapter have to end above the line with the buttons (desktop) or above the picture (phone) */
      const tooTall = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.ch')].flatMap((chapter) => {
        const steps = chapter.querySelector<HTMLElement>('.steps')!, meta = chapter.querySelector<HTMLElement>('.meta')!;
        const room = innerWidth <= 820 ? 150 : meta.offsetTop - steps.offsetTop - 10;
        return [...steps.children].filter((s) => s.scrollHeight > room).map((s) => `${chapter.id}: ${s.textContent}`);
      }));
      expect(tooTall).toEqual([]);
      const cut = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.btn, header a')].filter((e) => e.scrollWidth > e.clientWidth + 1 || (e.offsetParent && e.getBoundingClientRect().right > innerWidth)).map((e) => e.textContent));
      expect(cut).toEqual([]);
    });

    test('the menu fits every window', async ({ page }) => {
      await visit(page, path);
      /* inside a chapter, where the small portrait takes room too */
      await page.evaluate(() => window.scrollTo({ top: document.querySelector<HTMLElement>('.ch')!.offsetTop + 200, behavior: 'instant' }));
      for (const width of [360, 821, 959, 960, 1080, 1081, 1280]) {
        await page.setViewportSize({ width, height: 700 });
        await expect.poll(() => page.evaluate(() => {
          const links = [...document.querySelectorAll<HTMLElement>('header a:not(.skip)')].filter((a) => a.offsetParent).map((a) => ({ text: a.textContent!.trim(), box: a.getBoundingClientRect() }));
          return links.filter(({ box }, i) => box.right > innerWidth || box.height > 50 || (links[i + 1] && box.right > links[i + 1].box.left + 1)).map(({ text }) => text);
        }), `${width} pixels wide`).toEqual([]);
      }
    });

    test('downloads all three CVs, this language first', async ({ page }) => {
      await visit(page, path);
      const buttons = page.locator('.cv-head .btn');
      await expect(buttons).toHaveCount(3);
      const names: string[] = [];
      for (const button of await buttons.all()) {
        const [download] = await Promise.all([page.waitForEvent('download'), button.click()]);
        names.push(download.suggestedFilename());
        const file = await page.request.get(download.url()), body = await file.body();
        expect(body.subarray(0, 5).toString()).toBe('%PDF-');
        expect(body.length).toBeGreaterThan(20_000);
      }
      expect(names[0]).toBe(pdf);
      expect([...names].sort()).toEqual(LANGS.map((l) => l.pdf).sort());
    });
  });
}

test('all languages have the same parts', async ({ request }) => {
  const parts = await Promise.all(LANGS.map(async ({ path }) => [...(await (await request.get(path)).text()).matchAll(/<(?:section|article)[^>]* id="([^"]+)"/g)].map((m) => m[1])));
  expect(parts[0].length).toBeGreaterThan(10);
  expect(parts[1]).toEqual(parts[0]);
  expect(parts[2]).toEqual(parts[0]);
});
