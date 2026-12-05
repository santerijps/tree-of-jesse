import { test, expect } from '@playwright/test';

test.describe('home page "today" logic', () => {
  test('during the fast it links to today', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-05T10:00:00'));
    await page.goto('/tree-of-jesse/en/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Day 21 of the Nativity Fast');
    await expect(page.locator('[data-today]').getByText('David and Goliath')).toBeVisible();
    await expect(page.getByRole('link', { name: "Read today's passage" })).toHaveAttribute(
      'href',
      '/tree-of-jesse/en/day/21/',
    );
    await expect(page.getByText('20 days until the Nativity of Christ')).toBeVisible();
  });

  test('in Finnish', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-11-15T08:00:00'));
    await page.goto('/tree-of-jesse/fi/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Joulupaaston 1. päivä');
    await expect(page.getByRole('link', { name: 'Lue päivän lukukappale' })).toHaveAttribute(
      'href',
      '/tree-of-jesse/fi/paiva/1/',
    );
  });

  test('during the twelve days of Christmas', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2027-01-03T10:00:00'));
    await page.goto('/tree-of-jesse/en/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Day 10 of the Twelve Days of Christmas');
    await expect(page.getByRole('link', { name: "Read today's passage" })).toHaveAttribute(
      'href',
      '/tree-of-jesse/en/christmas/10/',
    );
  });

  test('outside the season it counts down to 15 November', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-07-01T10:00:00'));
    await page.goto('/tree-of-jesse/en/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('The Nativity Fast begins on 15 November');
    await expect(page.getByText('137 days until the fast begins')).toBeVisible();
  });

  test('without JavaScript it offers the calendar', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/tree-of-jesse/en/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Choose a day');
    await expect(page.getByRole('list', { name: 'Days on the Tree of Jesse' }).getByRole('link')).toHaveCount(52);
    await context.close();
  });

  test("shows today's symbol, weekday, progress and yesterday's reading", async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-05T10:00:00'));
    await page.goto('/tree-of-jesse/en/');
    const card = page.locator('[data-today]');
    await expect(card.locator('img.today-symbol')).toHaveAttribute('src', '/tree-of-jesse/symbols/sling.svg');
    await expect(card.locator('img.today-symbol')).toHaveAttribute('alt', '');
    await expect(card.getByText('Saturday 5 December')).toBeVisible();
    await expect(card.getByRole('progressbar')).toHaveAttribute('aria-valuetext', 'Day 21 of 40');
    await expect(card.getByRole('link', { name: 'David the Anointed King' })).toHaveAttribute(
      'href',
      '/tree-of-jesse/en/day/20/',
    );
  });

  test('on day 1 there is no yesterday link', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-11-15T10:00:00'));
    await page.goto('/tree-of-jesse/en/');
    await expect(page.getByText("Yesterday's reading:")).toHaveCount(0);
  });

  test('on Christmas Day it greets, then counts down to Theophany', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-25T10:00:00'));
    await page.goto('/tree-of-jesse/en/');
    await expect(page.getByText('Christ is born! Glorify Him!')).toBeVisible();
    await expect(page.locator('[data-today]').getByRole('link', { name: 'The Journey to Bethlehem' })).toBeVisible();
    await expect(page.getByRole('progressbar')).toHaveCount(0);

    await page.clock.setFixedTime(new Date('2027-01-05T10:00:00'));
    await page.reload();
    await expect(page.getByText('1 day until Theophany')).toBeVisible();
  });

  test('outside the season it offers day 1', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-07-01T10:00:00'));
    await page.goto('/tree-of-jesse/fi/');
    await expect(page.getByRole('link', { name: 'Aloita ensimmäisestä päivästä' })).toHaveAttribute(
      'href',
      '/tree-of-jesse/fi/paiva/1/',
    );
  });
});

test.describe('language', () => {
  test('root sends Finnish browsers to /fi/', async ({ browser }) => {
    const context = await browser.newContext({ locale: 'fi-FI' });
    const page = await context.newPage();
    await page.goto('/tree-of-jesse/');
    await expect(page).toHaveURL(/\/tree-of-jesse\/fi\/$/);
    await context.close();
  });

  test('root sends other browsers to /en/', async ({ browser }) => {
    const context = await browser.newContext({ locale: 'de-DE' });
    const page = await context.newPage();
    await page.goto('/tree-of-jesse/');
    await expect(page).toHaveURL(/\/tree-of-jesse\/en\/$/);
    await context.close();
  });

  test('the switcher goes to the same page in the other language', async ({ page }) => {
    await page.goto('/tree-of-jesse/en/day/7/');
    await page.getByRole('link', { name: 'Suomeksi' }).click();
    await expect(page).toHaveURL(/\/tree-of-jesse\/fi\/paiva\/7\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fi');
  });
});

test.describe('day pages', () => {
  test('previous and next cross from the fast into Christmas', async ({ page }) => {
    await page.goto('/tree-of-jesse/en/day/40/');
    await page.getByRole('link', { name: /Next day/ }).click();
    await expect(page).toHaveURL(/\/en\/christmas\/1\/$/);
    await page.getByRole('link', { name: /Previous day/ }).click();
    await expect(page).toHaveURL(/\/en\/day\/40\/$/);
  });

  test('day 1 has no previous link and Christmas day 12 has no next link', async ({ page }) => {
    await page.goto('/tree-of-jesse/en/day/1/');
    await expect(page.getByRole('link', { name: /Previous day/ })).toHaveCount(0);
    await page.goto('/tree-of-jesse/en/christmas/12/');
    await expect(page.getByRole('link', { name: /Next day/ })).toHaveCount(0);
  });
});

test('dark mode toggle is remembered', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/tree-of-jesse/en/');
  const toggle = page.getByRole('button', { name: 'Dark mode' });
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await page.goto('/tree-of-jesse/en/readings/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test.describe('information pages', () => {
  test('About has a table of contents and the accessibility statement', async ({ page }) => {
    await page.goto('/tree-of-jesse/en/about/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('About this site');
    const toc = page.getByRole('navigation', { name: 'On this page' });
    await toc.getByRole('link', { name: 'Accessibility statement' }).click();
    await expect(page).toHaveURL(/#accessibility-statement$/);
    await expect(page.getByRole('heading', { name: 'Accessibility statement', level: 2 })).toBeInViewport();
    await expect(page.getByText(/draft awaiting review/)).toHaveCount(0);
  });

  test('the Nativity Fast and the Tree of Jesse are marked as drafts until reviewed', async ({ page }) => {
    await page.goto('/tree-of-jesse/fi/joulupaasto/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Joulupaasto');
    await expect(page.getByText(/luonnos/)).toBeVisible();
    await page.goto('/tree-of-jesse/en/tree-of-jesse/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('The Tree of Jesse');
    await expect(page.getByRole('link', { name: 'PDF', exact: true }).first()).toHaveAttribute('href', /antiochian/);
  });
});
