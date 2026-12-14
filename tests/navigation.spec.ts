import { expect, test } from '@playwright/test';
import { expectNoLooseShortWords } from './helpers';

const paths = [
  '/',
  '/projekty',
  '/projekty/dom-na-zboczu',
  '/projekty/rezydencja-w-lesie',
  '/projekty/apartament-07',
  '/projekty/dom-miedzy-drzewami',
  '/projekty/pawilon-uslugowy',
  '/projekty/adaptacja-starej-stodoly',
  '/studio',
  '/oferta',
  '/proces',
  '/kontakt',
  '/konsultacja',
  '/polityka-prywatnosci',
];
const widths = [375, 390, 768, 1024, 1440, 1920];

for (const path of paths) {
  test(`${path} loads without errors or sideways scrolling`, async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Widths are covered by the desktop project');
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
    }
    await expectNoLooseShortWords(page);
    expect(errors).toEqual([]);
  });
}

test('internal links and anchors lead somewhere', async ({
  page,
  request,
  isMobile,
}) => {
  test.skip(isMobile, 'Same links on every width');
  const links = new Set<string>();
  for (const path of paths) {
    await page.goto(path);
    const found = await page
      .locator('a[href^="/"], a[href^="#"]')
      .evaluateAll((items) =>
        items.map((item) => {
          const { pathname, search, hash } = item as HTMLAnchorElement;
          return pathname + search + hash;
        }),
      );
    found.forEach((link) => links.add(link));
  }
  for (const link of links) {
    const response = await request.get(link);
    expect(response.status(), link).toBe(200);
    const anchor = link.split('#')[1];
    if (anchor) expect(await response.text(), link).toContain(`id="${anchor}"`);
  }
});

test('main navigation works', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) {
    await page.getByRole('button', { name: 'Menu' }).click();
    const menu = page.getByRole('dialog', { name: 'Menu' });
    await menu.getByRole('link', { name: 'Proces' }).click();
    await expect(menu).toBeHidden();
  } else {
    await page
      .getByRole('banner')
      .getByRole('link', { name: 'Proces' })
      .click();
  }
  await expect(page).toHaveURL('/proces');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Proces');
});

test('consultation and its assistant are easy to find', async ({ page }) => {
  await page.goto('/');
  const link = page
    .getByRole('banner')
    .getByRole('link', { name: 'Konsultacja', exact: true });
  await expect(link).toBeInViewport();
  await link.click();
  await expect(page).toHaveURL('/konsultacja');
  await expect(link).toHaveAttribute('aria-current', 'page');
  await expect(
    page.getByText(/Po trzech krokach Asystent inwestora/),
  ).toBeInViewport();
});

test('mobile menu closes with Escape and returns focus', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'The menu exists on small screens only');
  await page.goto('/');
  const button = page.getByRole('button', { name: 'Menu' });
  await button.click();
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeHidden();
  await expect(button).toBeFocused();
});

test('mobile menu closes with its button', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'The menu exists on small screens only');
  await page.goto('/');
  const button = page.getByRole('button', { name: 'Menu' });
  await button.click();
  const menu = page.getByRole('dialog', { name: 'Menu' });
  await menu.getByRole('button', { name: 'Zamknij menu' }).click();
  await expect(menu).toBeHidden();
  await expect(button).toBeFocused();
});

test('unknown address shows the 404 page with a way back', async ({ page }) => {
  const response = await page.goto('/nie-ma-takiej-strony');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('main').getByRole('link').first()).toBeVisible();
});

test('first Tab reaches the skip link', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Needs a physical keyboard');
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Przejdź do treści' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});

test('no-break space is as wide as a normal space', async ({ page }) => {
  await page.goto('/');
  const [normal, noBreak] = await page.evaluate(async () => {
    await document.fonts.ready;
    const context = document.createElement('canvas').getContext('2d');
    if (!context) return [0, 1];
    const { fontFamily } = getComputedStyle(document.body);
    context.font = `100px ${fontFamily}`;
    return ['i i', 'i\u00a0i'].map((text) => context.measureText(text).width);
  });
  expect(noBreak).toBe(normal);
});
