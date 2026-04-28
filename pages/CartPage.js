const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.cartTable = page.locator('#cart_info_table');
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.proceedToCheckoutButton = page.getByRole('link', { name: 'Proceed To Checkout' });
    this.registerLoginLink = page.getByRole('link', { name: 'Register / Login' });
  }

  async proceedToCheckout() {
    await this.click(this.proceedToCheckoutButton);
  }
}

module.exports = {
  CartPage
};
