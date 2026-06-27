const { Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
setDefaultTimeout(60000);
const { chromium } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');
const { SignupPage } = require('../pages/SignupPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { ContactUsPage } = require('../pages/ContactUsPage');
const { getEnv } = require('../utils/env');
const { log } = require('../utils/logger');

Before(async function () {
  this.env = getEnv();
  this.browser = await chromium.launch();
  
  this.context = await this.browser.newContext({
    baseURL: this.env.baseUrl,
    permissions: ['notifications']
  });
  
  this.page = await this.context.newPage();
  
  this.page.on('dialog', async (dialog) => {
    log('Browser dialog intercepted', { message: dialog.message() });
    await dialog.accept();
  });

  this.homePage = new HomePage(this.page);
  this.loginPage = new LoginPage(this.page);
  this.signupPage = new SignupPage(this.page);
  this.productsPage = new ProductsPage(this.page);
  this.cartPage = new CartPage(this.page);
  this.checkoutPage = new CheckoutPage(this.page);
  this.contactUsPage = new ContactUsPage(this.page);
});

After(async function () {
  if (this.page) {
    await this.page.close();
  }
  if (this.context) {
    await this.context.close();
  }
  if (this.browser) {
    await this.browser.close();
  }
});
