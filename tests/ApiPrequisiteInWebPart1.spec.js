const{test, expect, request} = require('@playwright/test');
const loginPayload={userEmail:"priyankaindulkar032@gmail.com",userPassword:"Priyanka@6176"};
const orderPayload={orders:[{country:"Cambodia",productOrderedId:"6960eae1c941646b7a8b3ed3"}]}


let token;
let orderId;
 test.beforeAll(async ()=>{

const apiContext= await request.newContext();


const loginResponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{

    data:loginPayload
})
 await expect(loginResponse.ok()).toBeTruthy();
 const loginResponseJson=await loginResponse.json();
 token= loginResponseJson.token;
 console.log("Token exists:", !!token);

const orderResponse= await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",{
 data: orderPayload,
 headers:{
    'Authorization': token,
    'Content-Type': 'application/json'
 }
 

})
const orderResponseJson = await orderResponse.json();
    console.log(orderResponseJson);
    orderId = orderResponseJson.orders[0];

 });

test('@API Verify that Order is displayed in History page Once order is created', async ({page})=>
{

await page.addInitScript((token) => {
    window.localStorage.setItem('token', token);
}, token);

await page.goto("https://rahulshettyacademy.com/client");
console.log(await page.evaluate(() => localStorage.getItem('token')));

await page.locator("button[routerLink*='myorders']").click();
await page.locator("tbody").waitFor();
const rows= await page.locator("tbody tr");
for(let j= 0; j<await rows.count(); ++j)
    {
    const rowOrderId=  await rows.nth(j).locator("th").textContent();
    if(orderId.includes(rowOrderId))
        {
        await rows.nth(j).locator("button").first().click();
        break;
    }
}
const orderIdDetails= await page.locator(".col-text").textContent();
await expect(orderId.includes(orderIdDetails)).toBeTruthy();
await expect(page.locator('div:has-text(" Billing Address ") ~ .text').first()).toHaveText("priyankaindulkar032@gmail.com");   
await expect(page.locator('div:has-text(" Billing Address ") ~ .text').last()).toContainText("Cambodia"); 
})