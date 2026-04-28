const path = require('path');
const { test, expect } = require('../fixtures/base.fixture');
const users = require('../test-data/users.json');
const productData = require('../test-data/products.json');
const contactData = require('../test-data/contact.json');
const { ProductDetailsPage } = require('../pages/ProductDetailsPage');

test.describe('Cart and checkout', () => {
  test('@regression should add a product to cart and complete checkout', async ({ homePage, loginPage, productsPage, cartPage, checkoutPage, env }) => {
    await homePage.open();
    await homePage.goToLogin();
    await loginPage.login(env.userEmail || users.validUser.email, env.userPassword || users.validUser.password);

    await homePage.goToProducts();
    await productsPage.openProductDetailsByName('Blue Top');

    const productDetailsPage = new ProductDetailsPage(productsPage.page);
    await expect(productDetailsPage.productInformation).toBeVisible();
    await productDetailsPage.setQuantity(2);
    await productDetailsPage.addToCart();

    await expect(productsPage.addedModal).toBeVisible();
    await productsPage.viewCartLink.click();

    await expect(cartPage.cartTable).toBeVisible();
    await expect(cartPage.cartRows).toHaveCount(1);

    await cartPage.proceedToCheckout();
    await expect(checkoutPage.addressDetailsHeading).toBeVisible();
    await expect(checkoutPage.reviewOrderHeading).toBeVisible();

    await checkoutPage.placeOrder(productData.checkoutComment);
    await checkoutPage.completePayment(productData.card);

    await expect(checkoutPage.orderSuccessMessage).toBeVisible();
  });

  test('@regression should handle contact form upload and success alert', async ({ homePage, contactUsPage }) => {
    const filePath = path.resolve(__dirname, '../test-data/uploads/sample-upload.txt');

    await homePage.open();
    await homePage.goToContactUs();

    await expect(contactUsPage.getInTouchHeader).toBeVisible();
    await contactUsPage.submitContactForm({
      ...contactData.contactForm,
      filePath
    });

    await expect(contactUsPage.successAlert).toContainText('Success!');
  });
});
