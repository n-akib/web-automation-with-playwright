const { BasePage } = require('./BasePage');

class ProductDetailsPage extends BasePage {
  constructor(page) {
    super(page);
    this.productInformation = page.locator('.product-information');
    this.quantityInput = page.locator('#quantity');
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
  }

  async setQuantity(quantity) {
    await this.quantityInput.fill(String(quantity));
  }

  async addToCart() {
    await this.click(this.addToCartButton);
  }
}

module.exports = {
  ProductDetailsPage
};
