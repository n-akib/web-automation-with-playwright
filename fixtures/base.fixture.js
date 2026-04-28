const base = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');
const { SignupPage } = require('../pages/SignupPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { ContactUsPage } = require('../pages/ContactUsPage');
const { ApiClient } = require('../utils/apiClient');
const { getEnv } = require('../utils/env');
const { log } = require('../utils/logger');

const test = base.test.extend({
  env: async ({}, use) => {
    await use(getEnv());
  },

  contextWithPermissions: async ({ browser }, use) => {
    const context = await browser.newContext({
      permissions: ['notifications']
    });
    await use(context);
    await context.close();
  },

  customPage: async ({ contextWithPermissions }, use) => {
    const page = await contextWithPermissions.newPage();
    page.on('dialog', async (dialog) => {
      log('Browser dialog intercepted', { message: dialog.message() });
      await dialog.accept();
    });
    await use(page);
    await page.close();
  },

  homePage: async ({ customPage }, use) => {
    await use(new HomePage(customPage));
  },

  loginPage: async ({ customPage }, use) => {
    await use(new LoginPage(customPage));
  },

  signupPage: async ({ customPage }, use) => {
    await use(new SignupPage(customPage));
  },

  productsPage: async ({ customPage }, use) => {
    await use(new ProductsPage(customPage));
  },

  cartPage: async ({ customPage }, use) => {
    await use(new CartPage(customPage));
  },

  checkoutPage: async ({ customPage }, use) => {
    await use(new CheckoutPage(customPage));
  },

  contactUsPage: async ({ customPage }, use) => {
    await use(new ContactUsPage(customPage));
  },

  apiClient: async ({ request, env }, use) => {
    await use(new ApiClient(request, env.baseUrl));
  }
});

module.exports = {
  test,
  expect: base.expect
};
