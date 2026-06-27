const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const users = require('../test-data/users.json');
const { assertUrlContains, generateUniqueEmail } = require('../utils/testHelpers');

Given('I am on the home page', async function () {
  await this.homePage.open();
});

When('I navigate to the login page', async function () {
  await this.homePage.goToLogin();
  await expect(this.loginPage.loginTitle).toBeVisible();
});

When('I enter valid email and password', async function () {
  const email = this.env.userEmail || users.validUser.email;
  const password = this.env.userPassword || users.validUser.password;
  await this.loginPage.login(email, password);
});

Then('I should see the logged in user label contains {string}', async function (expectedText) {
  await expect(this.homePage.loggedInAsLabel).toContainText(expectedText);
});

Then('the URL should contain {string}', async function (value) {
  await assertUrlContains(this.page, value);
});

When('I enter invalid email and password', async function () {
  await this.loginPage.login(users.invalidUser.email, users.invalidUser.password);
});

Then('I should see an error message', async function () {
  await expect(this.loginPage.errorMessage).toBeVisible();
});

When('I register a new user with name {string}', async function (name) {
  const uniqueEmail = generateUniqueEmail();
  await this.loginPage.startSignup(users.registrationUser.name, uniqueEmail);
  await expect(this.signupPage.accountInfoHeader).toBeVisible();
  
  await this.signupPage.fillRegistrationForm(users.registrationUser);
  await this.signupPage.submitRegistration();
  
  await expect(this.signupPage.accountCreatedMessage).toBeVisible();
  await this.signupPage.continueAfterAccountCreation();
});

Then('I should see the user is logged in', async function () {
  await expect(this.homePage.loggedInAsLabel).toContainText('Logged in as');
});

When('I logout', async function () {
  await this.homePage.logout();
});

Then('I should be redirected to the login page', async function () {
  await expect(this.loginPage.loginTitle).toBeVisible();
});
