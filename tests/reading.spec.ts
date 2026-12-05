import { test, expect } from '@playwright/test';

test.describe('reading page', () => {
  test('shows title, reference, symbol and text', async ({ page }) => {
    await page.goto('/tree-of-jesse/en/day/21/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('David and Goliath');
    await expect(page.getByText('1 Samuel 17:1–11; 17:32–54')).toBeVisible();
    await expect(page.getByText('Symbol: a sling')).toBeVisible();
    await expect(page.locator('.passage')).toContainText('Goliath');
  });

  test('shows the day symbol as a decorative image', async ({ page }) => {
    await page.goto('/tree-of-jesse/en/day/10/');
    const img = page.locator('img.header-symbol');
    await expect(img).toHaveAttribute('alt', '');
    await expect(img).toHaveAttribute('src', '/tree-of-jesse/symbols/lion.svg');
    expect(await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  });

  test('shows the commentary after the text, marked as a draft until reviewed', async ({ page }) => {
    await page.goto('/tree-of-jesse/fi/paiva/6/');
    const section = page.getByRole('region', { name: 'Lukukappaleesta' });
    await expect(section).toBeVisible();
    await expect(section.getByRole('heading', { level: 3 })).toHaveText([
      'Kertomus lyhyesti',
      'Miten se viittaa Kristukseen',
      'Symboli',
    ]);
    await expect(section.getByText(/luonnos/)).toBeVisible();
  });

  test('the Twelve Days of Christmas have commentaries too', async ({ page }) => {
    await page.goto('/tree-of-jesse/en/christmas/12/');
    const section = page.getByRole('region', { name: 'About this reading' });
    await expect(section.getByRole('heading', { level: 3 })).toHaveText([
      'The story',
      'How it points to Christ',
      'The symbol',
    ]);
  });

  test('the illuminated initial keeps the first word whole', async ({ page }) => {
    await page.goto('/tree-of-jesse/en/day/1/');
    const first = page.locator('.has-initial').first();
    await expect(first).toContainText('In the beginning');
  });

  test('chapters are split into several paragraphs, numbered at chapter starts only', async ({ page }) => {
    await page.goto('/tree-of-jesse/en/day/17/');
    const paras = page.locator('.passage .para');
    expect(await paras.count()).toBeGreaterThan(20);
    await expect(page.locator('.passage .para.chapter-start')).toHaveCount(4);
    await expect(page.locator('.passage .para.chapter-start').nth(1).locator('.vn').first()).toHaveText('2:1');
    await expect(page.locator('.passage .para:not(.chapter-start)').first().locator('.vn').first()).not.toContainText(':');
  });

  test('long readings have a jump list to each part', async ({ page }) => {
    await page.goto('/tree-of-jesse/en/day/13/');
    const jump = page.getByRole('navigation', { name: 'In this reading' });
    await expect(jump.getByRole('link')).toHaveCount(5);
    await jump.getByRole('link', { name: 'Exodus 11:1' }).click();
    await expect(page).toHaveURL(/#part-3$/);
    await expect(page.getByRole('heading', { name: 'Exodus 11:1' })).toBeInViewport();
  });

  test('short readings have no jump list', async ({ page }) => {
    await page.goto('/tree-of-jesse/en/day/6/');
    await expect(page.getByRole('navigation', { name: 'In this reading' })).toHaveCount(0);
  });

  test('verse numbers can be hidden, and the choice is remembered', async ({ page }) => {
    await page.goto('/tree-of-jesse/en/day/2/');
    const toggle = page.getByRole('button', { name: 'Verse numbers' });
    const number = page.locator('.vn').nth(1);
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(number).toBeVisible();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await expect(number).toBeHidden();
    await page.goto('/tree-of-jesse/en/day/3/');
    await expect(page.locator('.vn').nth(1)).toBeHidden();
  });

  test('arrow keys move between days', async ({ page }) => {
    await page.goto('/tree-of-jesse/fi/paiva/10/');
    await page.keyboard.press('ArrowRight');
    await expect(page).toHaveURL(/\/fi\/paiva\/11\/$/);
    await page.waitForLoadState('load'); // the key handler is attached by the new page's script
    await page.keyboard.press('ArrowLeft');
    await expect(page).toHaveURL(/\/fi\/paiva\/10\/$/);
  });

  test('arrow keys with a modifier do nothing', async ({ page }) => {
    await page.goto('/tree-of-jesse/en/day/10/');
    await page.keyboard.press('Alt+ArrowRight');
    await expect(page).toHaveURL(/\/en\/day\/10\/$/);
  });

  test('a missing Finnish part is announced on the page', async ({ page }) => {
    await page.goto('/tree-of-jesse/fi/paiva/34/');
    await expect(page.getByText(/ei ole vielä saatavilla.*Barukin kirja 3:36–38/)).toBeVisible();
  });

  test('print view hides navigation and controls', async ({ page }) => {
    await page.goto('/tree-of-jesse/en/day/21/');
    await page.emulateMedia({ media: 'print' });
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeHidden();
    await expect(page.getByRole('button', { name: 'Print' })).toBeHidden();
    await expect(page.locator('.passage')).toBeVisible();
  });

  test('print view gives the text and the commentary the same margins, commentary on its own page', async ({ page }) => {
    await page.goto('/tree-of-jesse/en/day/17/');
    await page.emulateMedia({ media: 'print' });
    const reading = await page.locator('.reading').boundingBox();
    const commentary = await page.locator('.commentary').boundingBox();
    const pageWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(reading!.width).toBeLessThan(pageWidth - 40);
    expect(reading!.x).toBeGreaterThan(20);
    expect(Math.abs(reading!.x - commentary!.x)).toBeLessThan(2);
    expect(Math.abs(reading!.width - commentary!.width)).toBeLessThan(2);
    expect(await page.locator('.commentary').evaluate((el) => getComputedStyle(el).breakBefore)).toBe('page');
  });
});
