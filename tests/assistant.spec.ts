import { expect, test } from '@playwright/test';
import {
  contact,
  expectNoLooseShortWords,
  fillAnswers,
  fillContact,
  fillForm,
  uniqueAddress,
} from './helpers';

const answers = {
  projectType: 'house',
  location: 'Kościelisko',
  area: '140',
  plot: 'owned',
  budget: '',
  timeline: 'year',
  style: '',
  users: '4',
  needs: '',
  materials: ['wood'],
  extra: '',
};

test.beforeEach(({ page }) =>
  page.setExtraHTTPHeaders({ 'x-forwarded-for': uniqueAddress() }),
);

test('demo mode is labelled and uses the answers', async ({ page }) => {
  await fillForm(page);
  const sent = page.waitForRequest('**/api/asystent');
  await page.getByRole('button', { name: 'Przygotuj brief' }).click();
  const body = (await sent).postData() ?? '';
  for (const value of Object.values(contact)) {
    expect(body).not.toContain(value);
  }
  await expect(page.getByText(/^Tryb demonstracyjny\./)).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Wstępny brief' }),
  ).toBeFocused();
  await expect(page.getByText(/Lokalizacja: Kościelisko\./)).toBeVisible();
  await expectNoLooseShortWords(page);
});

test('assistant works without contact details and closes on edit', async ({
  page,
}) => {
  await page.goto('/konsultacja');
  const ask = page.getByRole('button', { name: 'Przygotuj brief' });
  await expect(page.getByText(/^Po trzech krokach ułoży/)).toBeVisible();
  await expect(ask).toHaveCount(0);

  await fillAnswers(page);
  await ask.click();
  const result = page.getByText(/^Tryb demonstracyjny\./);
  await expect(result).toBeVisible();

  // Going on keeps the result, changing the answers removes it.
  await fillContact(page);
  await expect(result).toBeVisible();
  await page.getByRole('button', { name: 'Zmień: Inwestycja' }).click();
  await expect(result).toHaveCount(0);
  await page.getByLabel('Powierzchnia w m²').fill('99');
  await page.getByRole('button', { name: 'Wróć do podsumowania' }).click();
  await ask.click();
  await expect(page.getByText(/około 99\sm²/)).toBeVisible();
});

test('loading, failure and retry are shown', async ({ page }) => {
  await fillForm(page);
  let release = () => {};
  const held = new Promise<void>((resolve) => (release = resolve));
  await page.route(
    '**/api/asystent',
    async (route) => {
      await held;
      await route.abort();
    },
    { times: 1 },
  );
  await page.getByRole('button', { name: 'Przygotuj brief' }).click();
  await expect(page.getByText(/^Przygotowuję brief/)).toBeVisible();
  release();
  await expect(
    page.getByText(/^Nie ma połączenia z\sasystentem/),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Spróbuj ponownie' }).click();
  await expect(page.getByText(/^Tryb demonstracyjny\./)).toBeVisible();
});

test.describe('endpoint', () => {
  test('gives the same demo result for the same answers', async ({
    request,
  }) => {
    const headers = { 'x-forwarded-for': uniqueAddress() };
    const send = async () =>
      (await request.post('/api/asystent', { data: answers, headers })).json();
    const first = await send();
    expect(first.mode).toBe('demo');
    expect(await send()).toEqual(first);
  });

  test('rejects invalid, oversized and foreign requests', async ({
    request,
  }) => {
    const headers = { 'x-forwarded-for': uniqueAddress() };
    const status = async (data: unknown, extra = {}) =>
      (
        await request.post('/api/asystent', {
          data,
          headers: { ...headers, ...extra },
        })
      ).status();
    expect(await status({ ...answers, projectType: 'castle' })).toBe(400);
    expect(await status({ ...answers, email: contact.email })).toBe(400);
    expect(await status({ ...answers, needs: 'a'.repeat(601) })).toBe(400);
    expect(await status({ ...answers, needs: 'a'.repeat(9000) })).toBe(413);
    expect(await status(answers, { 'sec-fetch-site': 'cross-site' })).toBe(403);
  });

  test('limits the number of requests from one address', async ({
    request,
  }) => {
    const headers = { 'x-forwarded-for': uniqueAddress() };
    const send = () =>
      request.post('/api/asystent', { data: answers, headers });
    for (let count = 0; count < 5; count += 1) {
      expect((await send()).status()).toBe(200);
    }
    const blocked = await send();
    expect(blocked.status()).toBe(429);
    expect(Number(blocked.headers()['retry-after'])).toBeGreaterThan(0);
  });
});
