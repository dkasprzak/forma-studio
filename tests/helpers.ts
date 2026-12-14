import { randomInt } from 'node:crypto';
import { expect, type Page } from '@playwright/test';

/** The assistant limits requests per address, so each test gets its own. */
export function uniqueAddress() {
  return `10.${randomInt(256)}.${randomInt(256)}.${randomInt(256)}`;
}

export const contact = {
  name: 'Testowa Osoba',
  email: 'osoba@test.example',
  phone: '+48 600 100 200',
};

export const heading = (page: Page, name: string) =>
  page.getByRole('main').getByRole('heading', { level: 2, name });

export async function next(page: Page) {
  await page.getByRole('button', { name: 'Dalej' }).click();
}

export async function fillProjectType(page: Page) {
  await page.getByRole('radio', { name: 'Dom jednorodzinny' }).check();
  await next(page);
  await expect(heading(page, 'Inwestycja')).toBeFocused();
}

export async function fillInvestment(page: Page) {
  await page.getByLabel('Lokalizacja').fill('Kościelisko');
  await page.getByLabel('Powierzchnia w m²').fill('140');
  await page.getByRole('radio', { name: 'Tak, już mam' }).check();
  await next(page);
  await expect(heading(page, 'Preferencje')).toBeFocused();
}

export async function fillPreferences(
  page: Page,
  needs = 'Dwa pokoje do pracy',
) {
  await page.getByLabel('Liczba użytkowników').fill('4');
  await page.getByLabel('Potrzeby funkcjonalne').fill(needs);
  await page.getByRole('checkbox', { name: 'Drewno' }).check();
  await page.getByRole('checkbox', { name: 'Kamień' }).check();
  await next(page);
  await expect(heading(page, 'Asystent inwestora')).toBeFocused();
}

export async function fillContact(page: Page) {
  await page.getByLabel('Imię i nazwisko').fill(contact.name);
  await page.getByLabel('E-mail').fill(contact.email);
  await page.getByLabel('Telefon (opcjonalnie)').fill(contact.phone);
  await page.getByRole('checkbox', { name: /^Wiem, że dane/ }).check();
  await next(page);
  await expect(heading(page, 'Podsumowanie')).toBeFocused();
}

export async function fillAnswers(page: Page, needs?: string) {
  await page.goto('/konsultacja');
  await fillProjectType(page);
  await fillInvestment(page);
  await fillPreferences(page, needs);
}

export async function fillForm(page: Page, needs?: string) {
  await fillAnswers(page, needs);
  await fillContact(page);
}

/**
 * One-letter words must be followed by a no-break space. If this fails, run
 * node scripts/keep-short-words.mjs.
 */
export async function expectNoLooseShortWords(page: Page) {
  const loose = await page.evaluate(() => {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
    );
    const found: string[] = [];
    while (walker.nextNode()) {
      const { textContent, parentElement } = walker.currentNode;
      if (parentElement?.closest('script, style, noscript')) continue;
      const match = /(?:^|[\s„(])[aiouwz][ \n].{0,20}/i.exec(textContent ?? '');
      if (match) found.push(match[0]);
    }
    return found;
  });
  expect(loose).toEqual([]);
}
