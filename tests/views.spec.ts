import { test, expect, type Page } from '@playwright/test';

/** 0-based weekday column of the calendar cell holding the given day link. */
async function columnOf(page: Page, name: string): Promise<number> {
  return page.getByRole('link', { name }).evaluate((a) => (a.closest('td') as HTMLTableCellElement).cellIndex);
}

test.describe('calendar', () => {
  test('shows the season as three month tables, weeks starting on Monday', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-05T10:00:00'));
    await page.goto('/tree-of-jesse/en/calendar/');
    const tables = page.getByRole('table');
    await expect(tables).toHaveCount(3);
    await expect(tables.nth(0).locator('caption')).toHaveText('November 2026');
    await expect(tables.nth(2).locator('caption')).toHaveText('January 2027');
    await expect(tables.nth(0).getByRole('columnheader').first()).toHaveText(/Monday/);
    await expect(page.locator('td[data-day] a')).toHaveCount(52);
    // 5 December 2026 is a Saturday.
    expect(await columnOf(page, 'Day 21, 5 December: David and Goliath')).toBe(5);
  });

  test('marks today, past and future days', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-05T10:00:00'));
    await page.goto('/tree-of-jesse/en/calendar/');
    await expect(page.getByRole('link', { name: /^Day 21,/ })).toHaveAttribute('aria-current', 'date');
    await expect(page.locator('td[data-day="fast-20"]')).toHaveAttribute('data-state', 'past');
    await expect(page.locator('td[data-day="fast-22"]')).toHaveAttribute('data-state', 'future');
    await expect(page.locator('[aria-current]')).toHaveCount(2); // today + the Calendar nav link
    await expect(page.getByRole('list', { name: 'Key' })).toBeVisible();
  });

  test("re-lays the weeks for another year's weekdays", async ({ page }) => {
    await page.clock.setFixedTime(new Date('2027-11-20T10:00:00'));
    await page.goto('/tree-of-jesse/en/calendar/');
    await expect(page.getByRole('table').first().locator('caption')).toHaveText('November 2027');
    // 15 November 2027 is a Monday, 5 December 2027 a Sunday.
    expect(await columnOf(page, 'Day 1, 15 November: The Creation of the World')).toBe(0);
    expect(await columnOf(page, 'Day 21, 5 December: David and Goliath')).toBe(6);
    await expect(page.locator('td[data-day] a')).toHaveCount(52);
  });

  test('in Finnish', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-05T10:00:00'));
    await page.goto('/tree-of-jesse/fi/kalenteri/');
    await expect(page.getByRole('table').first().locator('caption')).toHaveText('marraskuu 2026');
    await expect(page.getByRole('link', { name: '21. päivä, 5. joulukuuta: Daavid ja Goljat' })).toBeVisible();
  });

  test('outside the season nothing is marked and the key is hidden', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-07-01T10:00:00'));
    await page.goto('/tree-of-jesse/en/calendar/');
    await expect(page.locator('[data-state]:not(.state-legend li)')).toHaveCount(0);
    await expect(page.getByRole('list', { name: 'Key' })).toBeHidden();
  });
});

test.describe('the Tree on the home page', () => {
  test('is an ordered list of all 52 days, root first', async ({ page }) => {
    await page.goto('/tree-of-jesse/en/');
    const items = page.getByRole('list', { name: 'Days on the Tree of Jesse' }).getByRole('link');
    await expect(items).toHaveCount(52);
    await expect(items.first()).toHaveAccessibleName(/^Day 1, 15 November: The Creation of the World/);
    await expect(items.last()).toHaveAccessibleName(/^Christmas, day 12, 5 January: John the Baptist/);
  });

  test('grows upwards: day 1 is at the bottom, Christmas 12 at the top', async ({ page }) => {
    await page.goto('/tree-of-jesse/en/');
    const list = page.getByRole('list', { name: 'Days on the Tree of Jesse' });
    const first = await list.getByRole('link').first().boundingBox();
    const last = await list.getByRole('link').last().boundingBox();
    expect(first!.y).toBeGreaterThan(last!.y);
  });

  test("marks today's ornament and offers a link to it", async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-05T10:00:00'));
    await page.goto('/tree-of-jesse/en/');
    const today = page.locator('#tree-fast-21');
    await expect(today).toHaveAttribute('data-state', 'today');
    await expect(today.getByRole('link')).toHaveAttribute('aria-current', 'date');
    await expect(today.getByText('Today')).toBeVisible();
    await expect(page.locator('#tree-christmas-1')).toHaveAttribute('data-state', 'future');
    await expect(page.getByRole('link', { name: "Go to today's ornament" })).toHaveAttribute('href', '#tree-fast-21');
  });

  test('outside the season there is no link to today', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-07-01T10:00:00'));
    await page.goto('/tree-of-jesse/en/');
    await expect(page.getByRole('link', { name: "Go to today's ornament" })).toBeHidden();
    await expect(page.getByRole('link', { name: 'Start from the root (day 1)' })).toBeVisible();
  });

  for (const width of [320, 1280]) {
    test(`ornament targets are at least 44 px at ${width} px wide`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/tree-of-jesse/en/');
      const sizes = await page
        .getByRole('list', { name: 'Days on the Tree of Jesse' })
        .getByRole('link')
        .evaluateAll((links) => links.map((a) => a.getBoundingClientRect()).map((r) => Math.min(r.width, r.height)));
      expect(Math.min(...sizes)).toBeGreaterThanOrEqual(44);
    });
  }
});

test('the list view shows every symbol', async ({ page }) => {
  await page.goto('/tree-of-jesse/en/readings/');
  await expect(page.locator('main img.day-symbol')).toHaveCount(52 + 3); // + the key's three samples
});
