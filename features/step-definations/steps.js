const { Given, When, Then } = require('@cucumber/cucumber');
const { POManager } = require('../../PageObject/POManager');
const { expect } = require('@playwright/test');


Given('a login with Ecommerce apllication with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {
  // Write code here that turns the phrase above into concrete actions
  this.username = username;
  this.password = password;
  const loginPage = this.poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(username, password);
});

When('Add {string} to cart', async function (productName) {
  this.productName = productName;
  // Write code here that turns the phrase above into concrete actions
  const dashboardPage = this.poManager.getDashboardPage();
  await dashboardPage.searchProductAddCart(productName);
  await dashboardPage.navigateToCart();

});

Then('Verify {string} is displayed in the cart', async function (expectedProductName) {
  // Write code here that turns the phrase above into concrete actions
  this.cartPage = this.poManager.getCartPage();
  await this.cartPage.verifyProductIsDisplayed(expectedProductName);
});

When('Enter Valid details and Place an order', { timeout: 100 * 1000 }, async function () {
  // Write code here that turns the phrase above into concrete actions
  await this.cartPage.checkout();
  await this.cartPage.selectCountry("India");
  await this.cartPage.verifyUsername(this.username);
  await this.cartPage.fillPaymentDetails();
  await this.cartPage.submitOrder();
  const orderReviewPage = this.poManager.getOrderReviewPage();
  this.orderId = await orderReviewPage.orderDetailsAfterPlaced(this.productName);
  console.log("Order ID:", this.orderId);
  await orderReviewPage.goToOrdersPage();
});

Then('Verify that order is present in the orderHistory', async function () {
  // Write code here that turns the phrase above into concrete actions
  const orderHistoryPage = this.poManager.getOrderHistoryPage();
  await orderHistoryPage.searchOrderAndSelect(this.orderId);

  expect(this.orderId.includes(await orderHistoryPage.getOrderId())).toBeTruthy();

  await expect(orderHistoryPage.orderUserDetails.first()).toHaveText(this.username);

  await expect(orderHistoryPage.orderUserDetails.last()).toContainText("India");
});

Given('a login with Ecommerce2 apllication with {string} and {string}', async function (username, password) {
  const userName = this.page.locator('#username');
  const signIn = this.page.locator('#signInBtn');
  await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  console.log(await this.page.title());
  await userName.fill(username);
  await this.page.locator('[type="password"]').fill(password);
  await signIn.click();
});

Then('Verify Error message is displayed', async function () {
  console.log(await this.page.locator('[style*="block"]').textContent());
  await expect(this.page.locator('[style*="block"]')).toContainText("Incorrect");
});