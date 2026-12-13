// Usage: node scripts/screenshots.mjs [label] [path,path] [width,width]
// Saves full-page screenshots to artifacts/screenshots/<label>.
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const base = process.env.BASE_URL ?? 'http://localhost:3000';
const [label = 'final', pathList, widthList] = process.argv.slice(2);

const paths = pathList?.split(',') ?? [
  '/',
  '/projekty',
  '/projekty/dom-na-zboczu',
  '/projekty/rezydencja-w-lesie',
  '/studio',
  '/oferta',
  '/proces',
  '/kontakt',
  '/konsultacja',
  '/polityka-prywatnosci',
];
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

const outDir = `artifacts/screenshots/${label}`;
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
for (const width of widths) {
  const page = await browser.newPage({
    viewport: { width, height: heights[width] ?? 900 },
    reducedMotion: 'reduce',
  });
  for (const path of paths) {
    await page.goto(base + path, { waitUntil: 'networkidle' });
    // Hide the Next.js development badge.
    await page.addStyleTag({ content: 'nextjs-portal { display: none }' });
    // Scroll once through the page so that lazy images load.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 80));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForLoadState('networkidle');
    const name = path === '/' ? 'home' : path.slice(1).replaceAll('/', '_');
    await page.screenshot({
      path: `${outDir}/${name}-${width}.jpg`,
      fullPage: true,
      quality: 80,
      type: 'jpeg',
    });
    if (path === '/') {
      await page.screenshot({
        path: `${outDir}/hero-${width}.jpg`,
        quality: 85,
        type: 'jpeg',
      });
    }
  }
  await page.close();
}
await browser.close();
