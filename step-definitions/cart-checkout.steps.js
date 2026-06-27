const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const users = require('../test-data/users.json');
const productData = require('../test-data/products.json');
const contactData = require('../test-data/contact.json');
const { ProductDetailsPage } = require('../pages/ProductDetailsPage');
const path = require('path');

Given('I am logged in with valid credentials', async function () {
  await this.homePage.open();
  await this.homePage.goToLogin();
  const email = this.env.userEmail || users.validUser.email;
  const password = this.env.userPassword || users.validUser.password;
  await this.loginPage.login(email, password);
});

When('I open product details for {string}', async function (productName) {
  await this.productsPage.openProductDetailsByName(productName);
  this.productDetailsPage = new ProductDetailsPage(this.page);
});

Then('I should see the product information', async function () {
  await expect(this.productDetailsPage.productInformation).toBeVisible();
});

When('I set the quantity to {int}', async function (quantity) {
  await this.productDetailsPage.setQuantity(quantity);
});

When('I add the product to the cart', async function () {
  await this.productDetailsPage.addToCart();
});

Then('I should see the product added modal', async function () {
  await expect(this.productsPage.addedModal).toBeVisible();
});

When('I click the view cart link', async function () {
  await this.productsPage.viewCartLink.click();
});

Then('I should see the cart table', async function () {
  await expect(this.cartPage.cartTable).toBeVisible();
});

Then('the cart should contain {int} row', async function (rowCount) {
  await expect(this.cartPage.cartRows).toHaveCount(rowCount);
});

When('I proceed to checkout', async function () {
  await this.cartPage.proceedToCheckout();
});

Then('I should see address details and order review headings', async function () {
  await expect(this.checkoutPage.addressDetailsHeading).toBeVisible();
  await expect(this.checkoutPage.reviewOrderHeading).toBeVisible();
});

When('I place the order with comments', async function () {
  await this.checkoutPage.placeOrder(productData.checkoutComment);
});

When('I complete the payment', async function () {
  await this.checkoutPage.completePayment(productData.card);
});

Then('I should see the order success message', async function () {
  await expect(this.checkoutPage.orderSuccessMessage).toBeVisible();
});

When('I navigate to the contact us page', async function () {
  await this.homePage.goToContactUs();
});

Then('I should see the Get In Touch header', async function () {
  await expect(this.contactUsPage.getInTouchHeader).toBeVisible();
});

When('I submit the contact form with sample file upload', async function () {
  const filePath = path.resolve(__dirname, '../test-data/uploads/sample-upload.txt');
  await this.contactUsPage.submitContactForm({
    ...contactData.contactForm,
    filePath
  });
});

Then('I should see the success alert message {string}', async function (message) {
  await expect(this.contactUsPage.successAlert).toContainText(message);
});
