const { test, expect } = require('../fixtures/base.fixture');

test.describe('Network interception and mocking', () => {
  test('@regression should mock products API response and validate UI shell', async ({ customPage, homePage }) => {
    await customPage.route('**/api/productsList', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          responseCode: 200,
          products: [
            {
              id: 999,
              name: 'Mocked Product',
              price: 'Rs. 500',
              brand: 'Mock Brand',
              category: {
                usertype: { usertype: 'Women' },
                category: 'Dress'
              }
            }
          ]
        })
      });
    });

    await homePage.open();
    await homePage.goToProducts();

    await expect(customPage.getByText('All Products')).toBeVisible();
    await expect(customPage.locator('.features_items')).toBeVisible();
  });
});
