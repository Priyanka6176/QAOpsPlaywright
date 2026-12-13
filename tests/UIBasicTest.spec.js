const{test, expect} = require('@playwright/test');
const { log } = require('console');



test('Browser context Playwright test', async ({browser})=>
{
const context= await browser.newContext();
const page= await context.newPage();
await page.goto("https://courses.rahulshettyacademy.com/");
console.log (await page.title());
await page.getByRole('link', { name: 'Sign up' }).click();
await page.locator('#name').fill("Priyanka");
await page.locator('#email').fill("priyankai6176@gmail.com");
await page.locator("[name='allowMarketingEmails']").click();
await page.locator('button[type="button"]').click();

}
);

test('Verify that user should not be able to sigup with empty fields', async ({page})=>
{
await page.goto("https://courses.rahulshettyacademy.com/");
console.log (await page.title());
await page.getByRole('link', { name: 'Sign up' }).click();
const header = page.locator('h3:has-text("Sign Up")');
await expect(header).toContainText("Sign Up");
await page.locator('button[type="button"]').click();
const error = page.locator('#my-error-id');
console.log(await page.locator('#my-error-id').textContent());
await expect(error).toContainText("Required field");
}
);

test('Invalid email field validation', async ({page})=>
{
await page.goto("https://courses.rahulshettyacademy.com/");
await page.getByRole('link', { name: 'Sign up' }).click();
await page.locator('#name').fill("test");
await page.locator('#email').fill("test");
await page.locator('button[type="button"]').click();
const errorMessage = page.locator('#my-error-id');
await expect(errorMessage).toContainText("Invalid email");
}
);

test('Invalid OTP verification', async ({page})=>
{
await page.goto("https://courses.rahulshettyacademy.com/");
await page.getByRole('link', { name: 'Sign up' }).click();
await page.locator('#name').fill("test");
await page.locator('#email').fill("test123@gmail.com8");
await page.locator('button[type="button"]').click();
await page.locator('input[data-testid="otp-input-0"]').fill("1");
await page.locator('input[data-testid="otp-input-1"]').fill("2");
await page.locator('input[data-testid="otp-input-2"]').fill("3");
await page.locator('input[data-testid="otp-input-3"]').fill("4");
await page.locator('input[data-testid="otp-input-4"]').fill("6");
await page.locator('input[data-testid="otp-input-5"]').fill("0");
await page.locator('button:has-text("Verify")').click();

await expect(
  page.getByText('Invalid code. Please try again.')
).toBeVisible();}
);

test('Page Playwright test', async ({page})=>
{

await page.goto("https://google.com/");
  console.log (await page.title());
 await expect(page).toHaveTitle("Google");

}
);