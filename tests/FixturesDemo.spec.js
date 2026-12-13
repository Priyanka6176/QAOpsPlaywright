const {expect}= require('@playwright/test');
const {customTest}= require('../utils/Fixtures');

customTest("Custome Fixture uses", async({authenticatedPage, createOrder, testDataForOrder})=>{
await authenticatedPage.goto("https://rahulshettyacademy.com/client");
await authenticatedPage.locator("button[routerLink*='myorders']").click();
await authenticatedPage.locator("tbody").waitFor();
const rows= await authenticatedPage.locator("tbody tr");
for(let j= 0; j<await rows.count(); ++j)
    {
    const rowOrderId=  await rows.nth(j).locator("th").textContent();
    if(createOrder.orderId.includes(rowOrderId))
        {
        await rows.nth(j).locator("button").first().click();
        break;
    }
}
const orderIdDetails= await authenticatedPage.locator(".col-text").textContent();
await expect(createOrder.orderId.includes(orderIdDetails)).toBeTruthy();
await expect(authenticatedPage.locator('div:has-text(" Billing Address ") ~ .text').first()).toHaveText("priyankaindulkar032@gmail.com");   
await expect(authenticatedPage.locator('div:has-text(" Billing Address ") ~ .text').last()).toContainText("Cambodia"); 




})

