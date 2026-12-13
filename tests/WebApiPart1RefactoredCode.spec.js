const{test, expect} = require('@playwright/test');
const {customTest}= require('../utils/Fixtures');

let orderId;


customTest('@API Verify that Order is displayed in History page Once order is created using custom fixture', async ({page, createOrder})=>
{

    
    await page.addInitScript(value => {
 
        window.localStorage.setItem('token',value);
    }, createOrder.token );

await page.goto("https://rahulshettyacademy.com/client");

await page.locator("button[routerLink*='myorders']").click();
await page.locator("tbody").waitFor();
const rows= await page.locator("tbody tr");
await page.locator("tbody tr").filter({hasText: createOrder.orderId}).locator("button", {name: "View"}).first().click();
const orderIdDetails= await page.locator(".col-text").textContent();
await expect(createOrder.orderId.includes(orderIdDetails)).toBeTruthy();
await expect(page.locator('div:has-text(" Billing Address ") ~ .text').first()).toHaveText("priyankaindulkar032@gmail.com");   
await expect(page.locator('div:has-text(" Billing Address ") ~ .text').last()).toContainText("Cambodia"); 
})