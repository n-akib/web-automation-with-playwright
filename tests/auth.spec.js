const { test, expect } = require('../fixtures/base.fixture');
const users = require('../test-data/users.json');
const { assertUrlContains, generateUniqueEmail } = require('../utils/testHelpers');

test.describe.configure({ mode: 'parallel' });

test.describe('Authentication flows', () => {
  test('@smoke should login with valid credentials', async ({ homePage, loginPage, env }) => {
    await homePage.open();
    await homePage.goToLogin();

    await expect(loginPage.loginTitle).toBeVisible();
    await loginPage.login(env.userEmail || users.validUser.email, env.userPassword || users.validUser.password);

    await expect(homePage.loggedInAsLabel).toContainText('Logged in as');
    await assertUrlContains(homePage.page, '/');
  });

  test('@regression should reject invalid login attempt', async ({ homePage, loginPage }) => {
    await homePage.open();
    await homePage.goToLogin();

    await loginPage.login(users.invalidUser.email, users.invalidUser.password);

    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('@regression should register a new user and complete logout flow', async ({ homePage, loginPage, signupPage }) => {
    const uniqueEmail = generateUniqueEmail();

    await homePage.open();
    await homePage.goToLogin();
    await loginPage.startSignup(users.registrationUser.name, uniqueEmail);

    await expect(signupPage.accountInfoHeader).toBeVisible();
    await signupPage.fillRegistrationForm(users.registrationUser);
    await signupPage.submitRegistration();

    await expect(signupPage.accountCreatedMessage).toBeVisible();
    await signupPage.continueAfterAccountCreation();
    await expect(homePage.loggedInAsLabel).toContainText('Logged in as');

    await homePage.logout();
    await expect(loginPage.loginTitle).toBeVisible();
  });
});
