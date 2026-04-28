const { test, expect } = require('../fixtures/base.fixture');
const productData = require('../test-data/products.json');

test.describe.configure({ mode: 'parallel' });

test.describe('Product search and filtering', () => {
  for (const searchTerm of productData.searchTerms) {
    test(`@smoke should search products using term: ${searchTerm}`, async ({ homePage, productsPage }) => {
      await homePage.open();
      await homePage.goToProducts();

      await expect(productsPage.allProductsHeader).toBeVisible();
      await productsPage.searchProduct(searchTerm);

      await expect(productsPage.searchedProductsHeader).toBeVisible();
      await expect(productsPage.productCards.first()).toContainText(searchTerm);
    });
  }

  test('@regression should filter products using women dress category', async ({ homePage, productsPage }) => {
    await homePage.open();
    await homePage.goToProducts();

    await productsPage.openWomenDressCategory();

    await expect(productsPage.page).toHaveURL(/category_products/);
    await expect(productsPage.page.getByText('Women - Dress Products')).toBeVisible();
  });
});
