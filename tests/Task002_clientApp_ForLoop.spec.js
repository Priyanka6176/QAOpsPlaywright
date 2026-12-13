const{test, expect} = require('@playwright/test');
const { log } = require('console');

test('Click on Add to cart button on multiple product', async ({page})=>
   
{
const productName= ["ZARA COAT 3","iphone 13 pro"];

const email= page.locator('#userEmail');
const pwd= page.locator('#userPassword');
const loginBtn= page.locator('[name="login"]');
const cardTitles= page.locator('.card-body b');
const products= page.locator('.card-body');
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
console.log (await page.title());
await email.fill("priyankaindulkar032@gmail.com");
await pwd.fill("Priyanka@6176");
await loginBtn.click();

await cardTitles.first().waitFor(); // alternate way if first one is not working
console.log(await cardTitles.allTextContents());
const count= await products.count();
let j= 0;
for(let i=0 ; i< count; ++i)
{
     const productText = await products.nth(i).locator("b").textContent();
      if (productName.includes(productText)) {
        await products.nth(i).locator('text= Add To Cart').click();
        j++;

        if (j === productName.length) {
            break;
        }
}}

await page.locator("[routerLink*='cart']").click();
await page.locator(".cart li").first().waitFor();
const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
expect(bool).toBeTruthy();
//await page.pause();
const bool1= await page.locator("h3:has-text('IPHONE 13 PRO')").isVisible();
expect(bool1).toBeTruthy();



})