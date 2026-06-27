const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

When('I navigate to the products page', async function () {
  await this.homePage.goToProducts();
});

Then('I should see the all products header', async function () {
  await expect(this.productsPage.allProductsHeader).toBeVisible();
});

When('I search for product {string}', async function (searchTerm) {
  await this.productsPage.searchProduct(searchTerm);
});

Then('I should see the searched products header', async function () {
  await expect(this.productsPage.searchedProductsHeader).toBeVisible();
});

Then('the first product card should contain text {string}', async function (searchTerm) {
  await expect(this.productsPage.productCards.first()).toContainText(searchTerm);
});

When('I open the women dress category', async function () {
  await this.productsPage.openWomenDressCategory();
});

Then('I should see {string}', async function (text) {
  await expect(this.page.getByText(text)).toBeVisible();
});
