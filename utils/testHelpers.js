const { expect } = require('@playwright/test');

async function waitForPageReady(page) {
  await page.waitForLoadState('domcontentloaded');
  await page.waitForLoadState('networkidle');
}

async function assertUrlContains(page, value) {
  await expect(page).toHaveURL(new RegExp(value));
}

function generateUniqueEmail(prefix = 'pw.user') {
  return `${prefix}.${Date.now()}@example.com`;
}

module.exports = {
  waitForPageReady,
  assertUrlContains,
  generateUniqueEmail
};
