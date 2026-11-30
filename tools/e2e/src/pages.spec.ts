// The pages: /map at each check year with no page or console errors, the legend, the map's record
// links, and an /e/ page for every record and place the checks name.
import { expect, test, type Page } from '@playwright/test';
import { formatYearParam } from 'map/url';
import { CHECKS, PLACES, RECORDS } from './expectations.ts';

/** Collects page errors and console errors for the test's lifetime. */
function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(`pageerror ${page.url()} ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console ${page.url()} ${message.text()}`);
  });
  return errors;
}

// /map/ rather than /map: vp preview answers /map with the home page's HTML (its SPA fallback), which
// Vue then reports as a hydration mismatch. The live host serves map/index.html for both.
async function openMap(page: Page, query: string): Promise<void> {
  await page.goto(`/map/?${query}`);
  await expect(page.locator('canvas').first()).toBeVisible();
  await page.waitForLoadState('networkidle');
}

for (const check of CHECKS) {
  const query = `t=${formatYearParam(check.year)}&v=${check.view}`;
  test(`map at ${query} has no errors`, async ({ page }) => {
    const errors = watchErrors(page);
    await openMap(page, query);
    // Let deck.gl draw a few frames; WebGL errors surface after the first render.
    await page.waitForTimeout(1000);
    expect(errors).toEqual([]);
  });
}

test('legend carries the confidence rows and the Pleiades credit', async ({ page }) => {
  await openMap(page, 't=265ce&v=20,37,4');
  const legend = page.locator('section[aria-labelledby="map-legend"]');
  await expect(legend.getByRole('heading', { name: 'Legend' })).toBeVisible();
  await expect(legend).toContainText(/A ·.*B ·.*C ·/su);
  await expect(legend).toContainText('Basemap: Natural Earth');
  await expect(legend.locator('a[href="https://pleiades.stoa.org/"]')).toHaveText('Pleiades');
});

test('a focused record links through to its page', async ({ page }) => {
  await openMap(page, 'focus=porphyry&t=265ce&v=20,37,4');
  const links = page.locator('a[href^="/e/"]');
  await expect(links.first()).toBeVisible();
  const href = await links.first().getAttribute('href');
  await links.first().click();
  await expect(page).toHaveURL(new RegExp(`${href ?? ''}/?$`, 'u'));
  await expect(page.locator('h1').first()).not.toBeEmpty();
});

test('a Pleiades place marks its coordinates', async ({ page }) => {
  await page.goto('/e/metapontum');
  await expect(page.getByText('(Pleiades)').first()).toBeVisible();
});

test('every record and place has an /e/ page', async ({ request }) => {
  const statuses = await Promise.all(
    [...RECORDS, ...PLACES].map(async (id) => `${id} ${(await request.get(`/e/${id}`)).status()}`),
  );
  expect(statuses.filter((status) => !status.endsWith(' 200'))).toEqual([]);
});
