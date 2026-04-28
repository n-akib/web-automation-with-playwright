const { BasePage } = require('./BasePage');

class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.addressDetailsHeading = page.getByText('Address Details');
    this.reviewOrderHeading = page.getByText('Review Your Order');
    this.commentTextArea = page.locator('textarea[name="message"]');
    this.placeOrderButton = page.getByRole('link', { name: 'Place Order' });
    this.nameOnCard = page.locator('input[data-qa="name-on-card"]');
    this.cardNumber = page.locator('input[data-qa="card-number"]');
    this.cvc = page.locator('input[data-qa="cvc"]');
    this.expiryMonth = page.locator('input[data-qa="expiry-month"]');
    this.expiryYear = page.locator('input[data-qa="expiry-year"]');
    this.payAndConfirmButton = page.locator('button[data-qa="pay-button"]');
    this.orderSuccessMessage = page.getByText('Congratulations! Your order has been confirmed!');
  }

  async placeOrder(comment) {
    await this.fill(this.commentTextArea, comment);
    await this.click(this.placeOrderButton);
  }

  async completePayment(card) {
    await this.fill(this.nameOnCard, card.name);
    await this.fill(this.cardNumber, card.number);
    await this.fill(this.cvc, card.cvc);
    await this.fill(this.expiryMonth, card.expiryMonth);
    await this.fill(this.expiryYear, card.expiryYear);
    await this.click(this.payAndConfirmButton);
  }
}

module.exports = {
  CheckoutPage
};
