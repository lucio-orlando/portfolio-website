import { test, expect, visit } from './page';

test('every step of every chapter comes up while scrolling', async ({ page }) => {
  await visit(page, '/');
  const chapters = await page.locator('.ch').evaluateAll((all) => all.map((c) => ({ id: c.id, steps: c.querySelectorAll('.steps > div').length })));
  expect(chapters.length).toBeGreaterThanOrEqual(4);
  for (const { id, steps } of chapters) for (let i = 0; i < steps; i++) {
    await page.evaluate(([id, i, n]) => {
      const c = document.getElementById(id as string)!;
      window.scrollTo({ top: c.offsetTop + ((i as number) + .15) / ((n as number) - .5) * (c.offsetHeight - innerHeight), behavior: 'instant' });
    }, [id, i, steps] as const);
    await expect(page.locator(`#${id} .steps > div`).nth(i), `${id}, step ${i + 1}`).toHaveCSS('opacity', '1');
  }
});

test('pictures, map and CV sheet are there', async ({ page }) => {
  const map = page.waitForResponse(/world\.json/);
  await visit(page, '/');
  expect((await map).status()).toBe(200);
  await expect(page.locator('#cv svg')).toHaveCount(1);
  expect(await page.locator('#cv svg g').count()).toBeGreaterThan(50);
  await expect.poll(() => page.evaluate(() => [...document.images].filter((i) => !i.complete || !i.naturalWidth).map((i) => i.src))).toEqual([]);
  expect(await page.evaluate(() => document.fonts.check('800 40px "Schibsted Grotesk"'))).toBe(true);
});

test('the map draws the countries that were visited', async ({ page }) => {
  await visit(page, '/');
  await page.evaluate(() => { const c = document.getElementById('trip')!; window.scrollTo({ top: c.offsetTop + (c.offsetHeight - innerHeight) * .4, behavior: 'instant' }); });
  /* orange is the colour of the countries where people speak Spanish */
  const orange = () => page.evaluate(() => {
    const m = document.querySelector<HTMLCanvasElement>('#map')!, d = m.getContext('2d')!.getImageData(0, 0, m.width, m.height).data;
    let n = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i] === 255 && d[i + 1] === 122 && d[i + 2] === 92) n++;
    return n / (d.length / 4);
  });
  await expect.poll(orange).toBeGreaterThan(.02);
});

/* on a phone the address bar slides away while scrolling: the window gets higher, but the photo must not jump */
test('the address bar of a phone does not disturb the photo', async ({ page }) => {
  await visit(page, '/');
  await page.evaluate(() => window.scrollTo({ top: innerHeight * .4, behavior: 'instant' }));
  const photo = () => page.evaluate(() => { const f = document.querySelector('#face')!.getBoundingClientRect(), c = document.querySelector<HTMLCanvasElement>('#face canvas')!; return [f.x, f.y, f.width, f.height, c.width, c.height].map(Math.round).join(); });
  let last = '';
  await expect.poll(async () => { const now = await photo(), same = now === last; last = now; return same; }).toBe(true);
  await page.evaluate(() => { const h = innerHeight; Object.defineProperty(window, 'innerHeight', { configurable: true, get: () => h + 60 }); dispatchEvent(new Event('resize')); });
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  expect(await photo()).toBe(last);
});

/* where the photo rests in its frame, the browser scrolls it together with the page */
test('the photo sits in its frame at the end of the page', async ({ page }) => {
  await visit(page, '/');
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  await expect(page.locator('#face')).toHaveCSS('position', 'absolute');
  const off = () => page.evaluate(() => { const a = document.querySelector('#face')!.getBoundingClientRect(), b = document.querySelector('#frame1')!.getBoundingClientRect(); return Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y), Math.abs(a.width - b.width), Math.abs(a.height - b.height)); });
  expect(await off()).toBeLessThan(1);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect(page.locator('#face')).toHaveCSS('position', 'fixed');
});

/* inside typst-swiss the photo moves into the CV; whoever leaves from there in one go, with the scroll bar for example, takes it along */
test('the photo is there after leaving the typst-swiss chapter in one go', async ({ page }) => {
  await visit(page, '/');
  await page.evaluate(() => { const c = document.getElementById('typst')!; window.scrollTo({ top: c.offsetTop + 1.2 / 3.5 * (c.offsetHeight - innerHeight), behavior: 'instant' }); });
  await expect(page.locator('#face')).toHaveCSS('opacity', '0');
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  await expect(page.locator('#face')).toHaveCSS('position', 'absolute');
  await expect(page.locator('#face')).toHaveCSS('opacity', '1');
});
