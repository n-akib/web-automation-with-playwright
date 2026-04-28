const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.homeCarousel = page.locator('#slider-carousel');
    this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login' });
    this.productsLink = page.getByRole('link', { name: 'Products' });
    this.cartLink = page.getByRole('link', { name: 'Cart' });
    this.contactUsLink = page.getByRole('link', { name: 'Contact us' });
    this.loggedInAsLabel = page.locator('a').filter({ hasText: 'Logged in as' });
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
    this.deleteAccountLink = page.getByRole('link', { name: 'Delete Account' });
    this.subscriptionEmail = page.locator('#susbscribe_email');
    this.subscribeButton = page.locator('#subscribe');
    this.subscriptionSuccess = page.getByText('You have been successfully subscribed!');
  }

  async open() {
    await this.goto('/');
    await this.expectVisible(this.homeCarousel);
  }

  async goToLogin() {
    await this.click(this.signupLoginLink);
  }

  async goToProducts() {
    await this.click(this.productsLink);
  }

  async goToCart() {
    await this.click(this.cartLink);
  }

  async goToContactUs() {
    await this.click(this.contactUsLink);
  }

  async logout() {
    await this.click(this.logoutLink);
  }

  async subscribe(email) {
    await this.subscriptionEmail.scrollIntoViewIfNeeded();
    await this.fill(this.subscriptionEmail, email);
    await this.click(this.subscribeButton);
  }
}

module.exports = {
  HomePage
};
