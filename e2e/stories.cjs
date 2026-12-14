const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');

const root = path.resolve(__dirname, '../storybook-static');
const origin = 'https://stories.test';

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.setDefaultTimeout(12000);
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => {
      if (message.type() === 'error' && message.text().includes('NG0')) errors.push(message.text());
    });
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      const file = path.join(root, url.pathname);
      if (url.origin !== origin || !fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
        return route.abort();
      }
      return route.fulfill({ path: file });
    });

    async function story(id, selector) {
      await page.goto(origin + '/iframe.html?id=components-' + id + '&viewMode=story');
      const target = page.locator('#storybook-root ' + selector);
      await target.first().waitFor();
      return target;
    }

    const heading = await story('card--default', '.card-header h2');
    assert.equal(await heading.innerText(), 'Заголовок карточки');
    await page.locator('.card-footer').waitFor();
    await story('card--without-footer', '.card-content');
    assert.ok(await page.locator('.card-footer').isHidden());
    const links = await story('list--default', '.list-item');
    assert.equal(await links.count(), 3);
    assert.equal(await page.locator('.list-item.active').count(), 1);
    await story('checkbox--default', '[role=checkbox]');
    await story('input--default', 'input');
    const button = await story('button--disabled', 'button');
    assert.ok(await button.isDisabled());
    assert.deepEqual(errors, []);
    console.log('Six Storybook scenarios passed');
  } finally {
    await browser.close();
  }
})();
