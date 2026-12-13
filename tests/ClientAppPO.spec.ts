
import{test, expect} from '@playwright/test';
import {POManager} from '../PageObject_Ts/POManager';
//JSON-> String->Js object
const dataset=JSON.parse(JSON.stringify(require('../utils/ClientAppPOTestData')));
import {customTestData} from '../utils_Ts/ClientAppPOTestDataBaseTest';

for(const data of dataset)
   {
test(`@Web Client App Login ${data.productName}`, async ({page})=>
   
{
   const poManager = new POManager(page); 

const loginPage = poManager.getLoginPage();
await loginPage.goTo();
await loginPage.validLogin(data.username,data.password);

const dashboardPage = poManager.getDashboardPage();
await dashboardPage.searchProductAddCart(data.productName);
await dashboardPage.navigateToCart();

const cartPage = poManager.getCartPage();
await cartPage.verifyProductIsDisplayed(data.productName);
await cartPage.checkout();
await cartPage.selectCountry("India");
await cartPage.verifyUsername(data.username);
await cartPage.fillPaymentDetails();
await cartPage.submitOrder();
const orderReviewPage = poManager.getOrderReviewPage();

const orderId: any=  await orderReviewPage.orderDetailsAfterPlaced(data.productName);
await orderReviewPage.goToOrdersPage();

const orderHistoryPage = poManager.getOrderHistoryPage();
await orderHistoryPage.searchOrderAndSelect(orderId);

 expect(orderId.includes(await orderHistoryPage.getOrderId())).toBeTruthy();

await expect(orderHistoryPage.orderUserDetails.first()).toHaveText(data.username);

await expect(orderHistoryPage.orderUserDetails.last()).toContainText("India");
});}

customTestData('Client App Login with Fixture', async ({page, testDataForPlaceAnOrder})=>
{
   const poManager = new POManager(page); 

const loginPage = poManager.getLoginPage();
await loginPage.goTo();
await loginPage.validLogin(testDataForPlaceAnOrder.username,testDataForPlaceAnOrder.password);

const dashboardPage = poManager.getDashboardPage();
await dashboardPage.searchProductAddCart(testDataForPlaceAnOrder.productName);
await dashboardPage.navigateToCart();

const cartPage = poManager.getCartPage();
await cartPage.verifyProductIsDisplayed(testDataForPlaceAnOrder.productName);
await cartPage.checkout();
await cartPage.selectCountry("India");
await cartPage.verifyUsername(testDataForPlaceAnOrder.username);
await cartPage.fillPaymentDetails();
await cartPage.submitOrder();
});


   