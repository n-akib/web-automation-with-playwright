const base = require('@playwright/test');
const { test: fixtureTest } = require('../fixtures/base.fixture');

const test = fixtureTest;
const { expect } = base;

test.describe('Form validation', () => {
  test('@regression should enforce HTML5 validation on signup email field', async ({ homePage, loginPage }) => {
    await homePage.open();
    await homePage.goToLogin();

    await loginPage.signupName.fill('QA User');
    await loginPage.signupEmail.fill('invalid-email-format');
    await loginPage.signupButton.click();

    const emailValidationMessage = await loginPage.signupEmail.evaluate((element) => element.validationMessage);
    expect(emailValidationMessage.length).toBeGreaterThan(0);
  });

  test('@regression should support soft assertions for subscription area', async ({ homePage }) => {
    await homePage.open();
    await homePage.subscribe('subscriber@example.com');

    await expect.soft(homePage.subscriptionSuccess).toBeVisible();
    await expect.soft(homePage.page.locator('#susbscribe_email')).toHaveValue('subscriber@example.com');
  });
});
