import { expect, test } from '@playwright/test';

const filters = [
  { id: 'mieszkaniowa', count: 4 },
  { id: 'wnetrza', count: 3 },
  { id: 'komercyjna', count: 1 },
  { id: 'adaptacje', count: 1 },
];

test('filters change the list and the address', async ({ page }) => {
  await page.goto('/projekty');
  const items = page.getByRole('main').locator('ul > li');
  await expect(items).toHaveCount(6);
  const group = page.getByRole('group', { name: /Filtruj projekty/ });
  for (const [index, { id, count }] of filters.entries()) {
    // The first button shows all projects.
    const button = group.getByRole('button').nth(index + 1);
    await button.click();
    await expect(page).toHaveURL(`/projekty?kategoria=${id}`);
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(items).toHaveCount(count);
  }
  await page.reload();
  await expect(items).toHaveCount(1);
  await group.getByRole('button', { name: 'Wszystkie' }).click();
  await expect(page).toHaveURL('/projekty');
  await expect(items).toHaveCount(6);
});

test('gallery works from the keyboard and returns focus', async ({ page }) => {
  await page.goto('/projekty/dom-na-zboczu');
  const photo = page.getByRole('button', { name: /^Powiększ zdjęcie/ }).nth(1);
  await photo.focus();
  await page.keyboard.press('Enter');
  const viewer = page.getByRole('dialog', { name: 'Galeria zdjęć' });
  await expect(viewer).toBeVisible();
  const counter = viewer.getByText(/^\d+ z\s\d+$/);
  const before = await counter.textContent();
  await page.keyboard.press('ArrowRight');
  await expect(counter).not.toHaveText(before ?? '');
  await page.keyboard.press('ArrowLeft');
  await expect(counter).toHaveText(before ?? '');
  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
  await expect(photo).toBeFocused();
});
