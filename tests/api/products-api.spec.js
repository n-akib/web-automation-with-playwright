const { test, expect } = require('../../fixtures/base.fixture');

test.describe('Products API', () => {
  test('@smoke should fetch products list successfully', async ({ apiClient }) => {
    const response = await apiClient.getProductsList();

    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);
  });

  test('@regression should search product through API', async ({ apiClient }) => {
    const response = await apiClient.searchProduct('Blue Top');

    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(JSON.stringify(body.products)).toContain('Blue Top');
  });
});
