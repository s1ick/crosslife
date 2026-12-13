const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '../dist/cross-life/browser');
const base = 'https://app.test/';
const types = {
  js: 'application/javascript',
  css: 'text/css',
  html: 'text/html',
  svg: 'image/svg+xml',
  ico: 'image/x-icon',
  json: 'application/json',
  png: 'image/png',
  jpg: 'image/jpeg',
  woff2: 'font/woff2',
};

async function check(p) {
  const errors = [];
  p.setDefaultTimeout(10000);
  p.on('pageerror', (err) => errors.push(err.message));
  // Route all requests in memory, including the SPA fallback. No external API required.
  await p.route('**/*', async (r) => {
    const u = new URL(r.request().url());
    if (u.href.startsWith(base)) {
      let file = path.resolve(root, u.pathname.slice(new URL(base).pathname.length) || 'index.html');
      if (!file.startsWith(root + path.sep)) return r.abort();
      if (!fs.existsSync(file) && !path.extname(file)) file = path.join(root, 'index.html');
      if (!fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
        errors.push(u.pathname);
        return r.abort();
      }
      return r.fulfill({
        path: file,
        contentType: types[path.extname(file).slice(1)] || 'application/octet-stream',
      });
    }
    return r.fulfill({ status: 404, body: '' });
  });
  await p.goto(base);
  const q = (selector) => p.locator(selector);
  const btn = (name) => p.getByRole('button', { name, exact: true });
  let choose = q('app-buttons button').filter({ hasText: 'Выбрать' });
  await choose.first().click();
  let items = q('.custom-checkbox');
  await items.first().waitFor();
  assert.equal(await items.count(), 20);
  await items.nth(0).click();
  await btn('Готово').click();
  await choose.last().click();
  await items.nth(3).click();
  await btn('Готово').click();
  let download = btn('Скачать отчёт PDF');
  assert.ok(await download.isDisabled());
  await choose.first().click();
  await items.nth(1).click();
  await btn('Готово').click();
  assert.ok(await download.isEnabled());
  const [pdf] = await Promise.all([p.waitForEvent('download', { timeout: 15000 }), download.click()]);
  assert.equal(
    fs
      .readFileSync(await pdf.path())
      .subarray(0, 5)
      .toString(),
    '%PDF-',
  );
  await p.goto(base + 'regions');
  await q('.leaflet-container').waitFor();
  await p.goto(base + 'home');
  await p.setViewportSize({ width: 375, height: 790 });
  await p.waitForTimeout(350);
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 375);
  assert.deepEqual(errors, []);
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    const page = await browser.newPage({
      viewport: { width: 1360, height: 910 },
      reducedMotion: 'reduce',
      serviceWorkers: 'block',
    });
    await check(page);
    console.log('Production smoke test passed');
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
