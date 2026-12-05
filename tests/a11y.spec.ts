import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/** Representative pages: every template, both languages. */
const pages = [
  '/tree-of-jesse/en/',
  '/tree-of-jesse/fi/',
  '/tree-of-jesse/en/readings/',
  '/tree-of-jesse/fi/lukukappaleet/',
  '/tree-of-jesse/en/day/1/',
  '/tree-of-jesse/en/day/40/',
  '/tree-of-jesse/en/day/13/',
  '/tree-of-jesse/fi/paiva/34/',
  '/tree-of-jesse/fi/paiva/21/',
  '/tree-of-jesse/en/christmas/1/',
  '/tree-of-jesse/fi/joulu/12/',
  '/tree-of-jesse/en/calendar/',
  '/tree-of-jesse/fi/kalenteri/',
  '/tree-of-jesse/fi/joulupaasto/',
  '/tree-of-jesse/en/nativity-fast/',
  '/tree-of-jesse/fi/iisain-puu/',
  '/tree-of-jesse/en/about/',
  '/tree-of-jesse/fi/tietoa/',
  '/tree-of-jesse/404.html',
];

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

for (const scheme of ['light', 'dark'] as const) {
  test.describe(`axe (${scheme})`, () => {
    test.use({ colorScheme: scheme });

    for (const path of pages) {
      test(path, async ({ page }) => {
        // In season, so the home page shows its full "today" card.
        await page.clock.setFixedTime(new Date('2026-12-05T10:00:00'));
        await page.goto(path);
        const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
        expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
      });
    }

    test('home out of season', async ({ page }) => {
      await page.clock.setFixedTime(new Date('2026-07-01T10:00:00'));
      await page.goto('/tree-of-jesse/fi/');
      const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
      expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
    });
  });
}

test('pages work at 320 px without horizontal scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of ['/tree-of-jesse/fi/', '/tree-of-jesse/en/readings/', '/tree-of-jesse/en/day/21/']) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});
