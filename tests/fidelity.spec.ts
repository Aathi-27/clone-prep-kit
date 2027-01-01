import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const viewports = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'laptop-1024', width: 1024, height: 768 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'phone-390', width: 390, height: 844 },
];

const outDir = path.join(process.cwd(), 'shots');
// Live deploys serve from a sub-path (GitHub Pages project site), so navigate to
// the full entry URL when BASE_URL is set instead of the origin root.
const entry = process.env.BASE_URL ?? '/';

test.beforeAll(() => {
  fs.mkdirSync(outDir, { recursive: true });
});

for (const viewport of viewports) {
  test(`screenshot ${viewport.name}`, async ({ page }) => {
    const consoleIssues: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error' || message.type() === 'warning') {
        consoleIssues.push(`${message.type()}: ${message.text()}`);
      }
    });
    page.on('pageerror', (error) => consoleIssues.push(`pageerror: ${error.message}`));
    page.on('requestfailed', (request) => consoleIssues.push(`requestfailed: ${request.url()}`));

    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto(entry, { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Clone Prep Kit' })).toBeVisible();
    await page.screenshot({ path: path.join(outDir, `${viewport.name}.png`), fullPage: true });

    expect(consoleIssues, `console must be clean on ${viewport.name}`).toEqual([]);
  });
}

test('every visible button has an accessible name', async ({ page }) => {
  await page.goto(entry, { waitUntil: 'networkidle' });
  const unnamed = await page.$$eval('button', (nodes) =>
    nodes
      .filter((node) => (node.textContent ?? '').trim() === '' && (node.getAttribute('aria-label') ?? '') === '')
      .map((node) => node.outerHTML.slice(0, 80)),
  );
  expect(unnamed).toEqual([]);
});
