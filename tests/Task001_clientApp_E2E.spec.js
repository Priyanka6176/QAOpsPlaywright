const{test, expect} = require('@playwright/test');
const { log } = require('console');

test('signin to client page and fetch all product name', async ({page})=>
   
{
const productName= "ZARA COAT 3";
const emailAddress='priyankaindulkar032@gmail.com';
const email= page.locator('#userEmail');
const pwd= page.locator('#userPassword');
const loginBtn= page.locator('[name="login"]');
const cardTitles= page.locator('.card-body b');
const products= page.locator('.card-body');
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
console.log (await page.title());
await email.fill(emailAddress);
await pwd.fill("Priyanka@6176");
await loginBtn.click();
/* await page.waitForLoadState('networkidle') Wait until the page finishes loading everything and no new internet/network activity
 happens for 500 milliseconds, then continue..
 Playwright waits and keeps checking:
1. “Is the page still loading something?”
2. If nothing loads for 500 ms, it assumes:
3. "Okay, page is stable now"
4. Then it moves to the next line of code.

 Important:
It may not work well if the app has:
-Continuous polling APIs
-WebSockets
-Background analytics calls
*/
//await page.waitForLoadState('networkidle');// first way
await cardTitles.first().waitFor(); // alternate way if first one is not working
console.log(await cardTitles.allTextContents());
const count= await products.count();
for(let i=0 ; i< count; ++i)
{
    if(await products.nth(i).locator("b").textContent()===productName)
    {
    await products.nth(i).locator('text= Add To Cart').click();
    break;
    }
}

await page.locator("[routerLink*='cart']").click();
await page.locator(".cart li").first().waitFor();
const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
expect(bool).toBeTruthy();

await page.locator("text=Checkout").click();
await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });
/*Here, a delay of 150 milliseconds is introduced between each key press.
That means it enters  i → (delay 150 ms) → enters n → (delay 150 ms) → enters d

By doing this, you give the application enough time to respond with the relevant options. */
const dropdown= page.locator(".ta-results")
await dropdown.waitFor();
const optionCount= await dropdown.locator("button").count();
for(let i=0; i<optionCount; ++i){ //.trim() → Removes any extra spaces from the beginning and end of the string.
   const text= await dropdown.locator("button").nth(i).textContent();
   if(text.trim()==="India"){
    await dropdown.locator("button").nth(i).click();
    break;
   }
}
await expect(page.locator('.user__name [type="text"]').first()).toHaveText(emailAddress);
await page.locator('div:has-text("CVV Code ") ~ input[type="text"]').fill("123456");
await page.locator('div:has-text("Name on Card ") ~ input[type="text"]').fill("Testing");
await page.locator('div:has-text("Apply Coupon ") ~ input[type="text"]').fill("rahulshettyacademy");
await page.locator('[type="submit"]').click();
await expect(page.locator('p.ng-star-inserted')).toHaveText("* Coupon Applied");

await page.locator(".action__submit ").click();
await expect(page.locator('.hero-primary')).toHaveText("Thankyou for the order. ");
const orderId= await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
console.log(orderId);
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
await expect(page.locator('div:has-text(" Billing Address ") ~ .text').first()).toHaveText(emailAddress);   
await expect(page.locator('div:has-text(" Billing Address ") ~ .text').last()).toContainText("India"); 
})