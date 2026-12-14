import { expect, test } from '@playwright/test';
import {
  contact,
  expectNoLooseShortWords,
  fillContact,
  fillForm,
  fillInvestment,
  fillPreferences,
  fillProjectType,
  heading,
  next,
} from './helpers';

test('full form ends with a summary and does not pretend to send it', async ({
  page,
}) => {
  const posts: string[] = [];
  page.on('request', (request) => {
    if (request.method() === 'POST') posts.push(request.url());
  });
  await fillForm(page);

  const main = page.getByRole('main');
  for (const answer of [
    'Dom jednorodzinny',
    'Kościelisko',
    '140',
    'Drewno, Kamień',
    contact.email,
  ]) {
    await expect(main.getByText(answer, { exact: true })).toBeVisible();
  }
  await expect(main.getByText('Niczego nie wysłaliśmy.')).toBeVisible();
  expect(posts).toEqual([]);
});

test('each step validates its own fields and focuses the first error', async ({
  page,
}) => {
  await page.goto('/konsultacja');
  await next(page);
  await expect(page.getByText('Wybierz rodzaj projektu')).toBeVisible();
  await fillProjectType(page);

  const area = page.getByLabel('Powierzchnia w m²');
  await area.fill('dużo');
  await next(page);
  await expect(area).toBeFocused();
  await expect(area).toHaveAttribute('aria-invalid', 'true');
  await expect(area).toHaveAccessibleDescription(/Wpisz samą liczbę/);
  await area.fill('0');
  await expect(area).toHaveAccessibleDescription(/większą od zera/);
  await area.fill('120,5');
  await expect(area).toHaveAttribute('aria-invalid', 'false');
  await next(page);

  const needs = page.getByLabel('Potrzeby funkcjonalne');
  await needs.fill('a'.repeat(601));
  await next(page);
  await expect(needs).toHaveAccessibleDescription(/Skróć odpowiedź do 600/);
  await needs.fill('');
  await next(page);

  await page.getByLabel('E-mail').fill('osoba@');
  await page.getByLabel('Telefon (opcjonalnie)').fill('123');
  await next(page);
  await expect(page.getByText('Podaj imię i nazwisko')).toBeVisible();
  await expect(page.getByText(/w\sformacie nazwa@domena.pl/)).toBeVisible();
  await expect(page.getByText(/co najmniej 9 cyfr/)).toBeVisible();
  await expect(page.getByText(/^Zaznacz, żeby przejść/)).toBeVisible();
  await expect(page.getByLabel('Imię i nazwisko')).toBeFocused();
  await expectNoLooseShortWords(page);
});

test('optional questions can stay empty', async ({ page }) => {
  await page.goto('/konsultacja');
  await fillProjectType(page);
  await expectNoLooseShortWords(page);
  await next(page);
  await expectNoLooseShortWords(page);
  await next(page);
  await fillContact(page);
  await expect(page.getByText('Bez odpowiedzi')).toHaveCount(10);
});

test('answers survive a reload, contact details do not', async ({ page }) => {
  await fillForm(page);
  const stored = await page.evaluate(() =>
    JSON.stringify({ ...sessionStorage }),
  );
  expect(stored).toContain('Kościelisko');
  for (const value of Object.values(contact)) {
    expect(stored).not.toContain(value);
  }

  await page.reload();
  await expect(page.getByText('Krok 4 z 5')).toBeVisible();
  await expect(page.getByLabel('Imię i nazwisko')).toHaveValue('');
  await page.getByRole('button', { name: 'Zmień: Inwestycja' }).click();
  await expect(page.getByLabel('Lokalizacja')).toHaveValue('Kościelisko');
  await expect(page.getByRole('radio', { name: 'Tak, już mam' })).toBeChecked();
});

test('a damaged draft does not break the form', async ({ page }) => {
  await page.addInitScript(() =>
    sessionStorage.setItem(
      'forma-konsultacja',
      '{"step":3,"answers":{"projectType":"castle","location":5}}',
    ),
  );
  await page.goto('/konsultacja');
  await expect(page.getByText('Krok 1 z 5')).toBeVisible();
});

test('a step edited from the summary leads back to it', async ({ page }) => {
  await fillForm(page);
  await page.getByRole('button', { name: 'Zmień: Inwestycja' }).click();
  const area = page.getByLabel('Powierzchnia w m²');
  await area.fill('błąd');
  // The summary is reached only through the validating button.
  await expect(
    page.getByRole('button', { name: 'Zmień: Podsumowanie' }),
  ).toHaveCount(0);

  // Leaving an invalid step through another one must not skip validation.
  await page.getByRole('button', { name: 'Zmień: Rodzaj projektu' }).click();
  await page.getByRole('radio', { name: 'Przebudowa' }).check();
  await page.getByRole('button', { name: 'Wróć do podsumowania' }).click();
  await expect(heading(page, 'Inwestycja')).toBeFocused();
  await expect(area).toHaveAttribute('aria-invalid', 'true');

  await area.fill('95');
  await page.getByRole('button', { name: 'Wróć do podsumowania' }).click();
  await expect(heading(page, 'Podsumowanie')).toBeFocused();
  await expect(page.getByText('95', { exact: true })).toBeVisible();
  await expect(page.getByText('Przebudowa', { exact: true })).toBeVisible();
});

test('summary can be copied and cleared', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await fillForm(page);
  await page.getByRole('button', { name: 'Skopiuj podsumowanie' }).click();
  await expect(page.getByText('Skopiowano do schowka.')).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain('Lokalizacja: Kościelisko');
  expect(copied).toContain('Orientacyjny budżet: Bez odpowiedzi');

  const clear = page.getByRole('button', { name: 'Wyczyść odpowiedzi' });
  await clear.click();
  await page.getByRole('button', { name: 'Zostaw' }).click();
  await expect(clear).toBeFocused();
  await expect(page.getByText('Kościelisko', { exact: true })).toBeVisible();

  await clear.click();
  await expect(page.getByRole('button', { name: 'Zostaw' })).toBeFocused();
  await page.getByRole('button', { name: 'Usuń odpowiedzi' }).click();
  await expect(heading(page, 'Rodzaj projektu')).toBeFocused();
  await expect(page.getByRole('radio', { checked: true })).toHaveCount(0);
  expect(await page.evaluate(() => sessionStorage.length)).toBe(0);
});

test('form works with the keyboard alone', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Needs a physical keyboard');
  await page.goto('/konsultacja');
  const firstType = page.getByRole('radio', { name: 'Dom jednorodzinny' });
  await expect(page.getByRole('button', { name: 'Dalej' })).toBeEnabled();
  await firstType.focus();
  await page.keyboard.press('Space');
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('radio', { name: 'Wnętrze' })).toBeChecked();
  await page.keyboard.press('Enter');
  await expect(heading(page, 'Inwestycja')).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(page.getByLabel('Lokalizacja')).toBeFocused();
  await page.keyboard.type('Nowy Targ');
  await page.keyboard.press('Enter');
  await expect(heading(page, 'Preferencje')).toBeFocused();
});

test('step back keeps the answers', async ({ page }) => {
  await page.goto('/konsultacja');
  await fillProjectType(page);
  await fillInvestment(page);
  await fillPreferences(page);
  await page.getByRole('button', { name: 'Wstecz' }).click();
  await expect(page.getByLabel('Potrzeby funkcjonalne')).toHaveValue(
    'Dwa pokoje do pracy',
  );
  await expect(page.getByRole('checkbox', { name: 'Drewno' })).toBeChecked();
});
