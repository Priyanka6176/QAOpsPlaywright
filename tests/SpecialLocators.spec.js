const{test, expect} = require('@playwright/test');

test('@Web playwright special locators', async ({page})=>
{
await page.goto("https://rahulshettyacademy.com/angularpractice/");
await page.getByLabel('Check me out if you Love IceCreams!').click();
await page.getByLabel('Employed').check();
await page.getByLabel('Gender').selectOption("Female");
//await page.getByLabel("Password").type("1234Abc");
await page.getByPlaceholder("Password").fill("1234Abc");
await page.getByRole("Button",{name: "Submit"}).click();
await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
await page.getByRole("Link", {name: "Shop"}).click();
await page.locator('app-card').filter({hasText:'Nokia Edge'}).getByRole("button").click();

})
