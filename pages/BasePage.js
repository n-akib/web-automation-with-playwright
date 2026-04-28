const { expect } = require('@playwright/test');
const { waitForPageReady } = require('../utils/testHelpers');

class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(path = '') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    await waitForPageReady(this.page);
  }

  async click(locator) {
    await locator.click();
  }

  async fill(locator, value) {
    await locator.fill(value);
  }

  async expectVisible(locator) {
    await expect(locator).toBeVisible();
  }
}

module.exports = {
  BasePage
};
