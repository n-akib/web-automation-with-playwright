const { test, expect } = require('../fixtures/base.fixture');

test.describe('Iframe handling demo', () => {
  test('@regression should interact with a runtime iframe example', async ({ customPage }) => {
    await customPage.setContent(`
      <html>
        <body>
          <iframe id="demo-frame" srcdoc="<html><body><button id='inside-frame'>Frame Button</button></body></html>"></iframe>
        </body>
      </html>
    `);

    const frameLocator = customPage.frameLocator('#demo-frame');
    await frameLocator.locator('#inside-frame').click();

    await expect(frameLocator.locator('#inside-frame')).toBeVisible();
  });
});
