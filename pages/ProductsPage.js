const { BasePage } = require('./BasePage');

class ProductsPage extends BasePage {
  constructor(page) {
    super(page);
    this.allProductsHeader = page.getByText('All Products');
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchedProductsHeader = page.getByText('Searched Products');
    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.categoryWomenDress = page.locator('a[href="#Women"]');
    this.dressCategoryLink = page.locator('a[href="/category_products/1"]');
    this.addedModal = page.locator('#cartModal');
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.viewCartLink = page.locator('#cartModal').getByRole('link', { name: 'View Cart' });
  }

  async searchProduct(productName) {
    await this.fill(this.searchInput, productName);
    await this.click(this.searchButton);
  }

  async openWomenDressCategory() {
    await this.click(this.categoryWomenDress);
    await this.click(this.dressCategoryLink);
  }

  async addProductToCartByIndex(index = 0) {
    const card = this.productCards.nth(index);
    await card.hover();
    await card.locator('a.add-to-cart').first().click();
  }

  async openProductDetailsByName(productName) {
    await this.page.locator('.productinfo').filter({ hasText: productName }).getByRole('link', { name: 'View Product' }).click();
  }
}

module.exports = {
  ProductsPage
};
