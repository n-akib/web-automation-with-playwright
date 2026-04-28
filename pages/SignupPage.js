const { BasePage } = require('./BasePage');

class SignupPage extends BasePage {
  constructor(page) {
    super(page);
    this.accountInfoHeader = page.getByText('Enter Account Information');
    this.titleMr = page.locator('#id_gender1');
    this.passwordInput = page.locator('#password');
    this.dayDropdown = page.locator('#days');
    this.monthDropdown = page.locator('#months');
    this.yearDropdown = page.locator('#years');
    this.newsletterCheckbox = page.locator('#newsletter');
    this.offersCheckbox = page.locator('#optin');
    this.firstName = page.locator('#first_name');
    this.lastName = page.locator('#last_name');
    this.company = page.locator('#company');
    this.address1 = page.locator('#address1');
    this.address2 = page.locator('#address2');
    this.country = page.locator('#country');
    this.state = page.locator('#state');
    this.city = page.locator('#city');
    this.zipcode = page.locator('#zipcode');
    this.mobileNumber = page.locator('#mobile_number');
    this.createAccountButton = page.locator('button[data-qa="create-account"]');
    this.accountCreatedMessage = page.getByText('Account Created!');
    this.continueButton = page.locator('a[data-qa="continue-button"]');
  }

  async fillRegistrationForm(user) {
    await this.click(this.titleMr);
    await this.fill(this.passwordInput, user.password);
    await this.dayDropdown.selectOption(user.birthDay);
    await this.monthDropdown.selectOption(user.birthMonth);
    await this.yearDropdown.selectOption(user.birthYear);
    if (user.subscribeNewsletter) {
      await this.newsletterCheckbox.check();
    }
    if (user.receiveOffers) {
      await this.offersCheckbox.check();
    }
    await this.fill(this.firstName, user.firstName);
    await this.fill(this.lastName, user.lastName);
    await this.fill(this.company, user.company);
    await this.fill(this.address1, user.address1);
    await this.fill(this.address2, user.address2);
    await this.country.selectOption(user.country);
    await this.fill(this.state, user.state);
    await this.fill(this.city, user.city);
    await this.fill(this.zipcode, user.zipcode);
    await this.fill(this.mobileNumber, user.mobileNumber);
  }

  async submitRegistration() {
    await this.click(this.createAccountButton);
  }

  async continueAfterAccountCreation() {
    await this.click(this.continueButton);
  }
}

module.exports = {
  SignupPage
};
