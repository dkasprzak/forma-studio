// Usage: node scripts/screenshots-states.mjs [label] [width,width]
// Saves interactive states (form steps, menu, gallery) that a plain page
// visit does not show. Also writes undersized touch targets to targets.json.
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const base = process.env.BASE_URL ?? 'http://localhost:3000';
const [label = 'final', widthList] = process.argv.slice(2);
const widths = widthList?.split(',').map(Number) ?? [
  375, 390, 768, 1024, 1440, 1920,
];
const heights = {
  375: 667,
  390: 844,
  768: 1024,
  1024: 768,
  1440: 900,
  1920: 1080,
};
const minTarget = 48;
const paths = [
  '/',
  '/projekty',
  '/projekty/dom-na-zboczu',
  '/studio',
  '/oferta',
  '/proces',
  '/kontakt',
  '/konsultacja',
  '/polityka-prywatnosci',
  '/nie-ma-takiej-strony',
];

const outDir = `artifacts/screenshots/${label}`;
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const targets = {};

for (const width of widths) {
  const page = await browser.newPage({
    viewport: { width, height: heights[width] ?? 900 },
    reducedMotion: 'reduce',
    locale: 'pl-PL',
  });
  const shot = async (name, fullPage = true) => {
    // The off-screen skip link shows up in full-page shots of a scrolled page.
    await page.addStyleTag({
      content: 'nextjs-portal, a[href="#tresc"] { display: none }',
    });
    await page.waitForTimeout(400);
    await page.screenshot({
      path: `${outDir}/${name}-${width}.jpg`,
      fullPage,
      quality: 80,
      type: 'jpeg',
    });
  };
  const next = () => page.getByRole('button', { name: 'Dalej' }).click();

  for (const path of paths) {
    await page.goto(base + path, { waitUntil: 'networkidle' });
    targets[`${path} ${width}`] = await page.evaluate(
      (min) =>
        [...document.querySelectorAll('a, button')]
          .map((el) => [el, el.getBoundingClientRect()])
          .filter(([, box]) => box.width > 1 && box.height > 1)
          .filter(([, box]) => Math.round(box.height) < min)
          .map(([el, box]) => ({
            text: el.textContent.trim().slice(0, 50),
            height: Math.round(box.height),
            area: el.closest('footer, header, main')?.tagName,
          })),
      minTarget,
    );
    if (path === '/nie-ma-takiej-strony') await shot('404');
  }

  await page.goto(`${base}/konsultacja`, { waitUntil: 'networkidle' });
  await next();
  await shot('form-1-error');
  await page.getByRole('radio', { name: 'Dom jednorodzinny' }).check();
  await next();
  await page.getByLabel('Lokalizacja').fill('Kościelisko');
  await page.getByLabel('Powierzchnia w m²').fill('140');
  await page.getByRole('radio', { name: 'Tak, już mam' }).check();
  await shot('form-2');
  await next();
  await page.getByLabel('Liczba użytkowników').fill('4');
  await page.getByLabel('Potrzeby funkcjonalne').fill('Dwa pokoje do pracy');
  await page.getByRole('checkbox', { name: 'Drewno' }).check();
  await page.getByRole('checkbox', { name: 'Kamień' }).check();
  await shot('form-3');
  await next();
  await shot('form-4');
  await next();
  await shot('form-4-error');
  await page.getByLabel('Imię i nazwisko').fill('Testowa Osoba');
  await page.getByLabel('E-mail').fill('osoba@test.example');
  await page.getByRole('checkbox', { name: /^Wiem, że dane/ }).check();
  await next();
  await shot('form-5');
  await page.getByRole('button', { name: 'Wyczyść odpowiedzi' }).click();
  await shot('form-5-clear');

  await page.goto(base, { waitUntil: 'networkidle' });
  const menu = page.getByRole('button', { name: /menu/i });
  if (await menu.isVisible()) {
    await menu.click();
    await shot('menu', false);
  }

  await page.goto(`${base}/projekty/dom-na-zboczu`, {
    waitUntil: 'networkidle',
  });
  await page
    .getByRole('main')
    .getByRole('button', { name: /powiększ/i })
    .first()
    .click();
  await page.waitForLoadState('networkidle');
  await shot('gallery', false);
  await page.close();
}
await writeFile(`${outDir}/targets.json`, JSON.stringify(targets, null, 2));
await browser.close();
