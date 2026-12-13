const{test, expect} = require('@playwright/test');

test('expect timeout of test and steplevel', async ({page})=>
{
const slowExpect= expect.configure({timeout:10000});
await page.goto("https://rahulshettyacademy.com/angularpractice/");
await page.getByLabel('Check me out if you Love IceCreams!').click();
await page.getByLabel('Employed').check();
await page.getByLabel('Gender').selectOption("Female");
//await page.getByLabel("Password").type("1234Abc");
await page.getByPlaceholder("Password").fill("1234Abc");
await page.getByRole("Button",{name: "Submit"}).click();

//await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
//Assertion step level timeout is below
await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout: 10000});
// Test level timeout is below
await slowExpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
await page.getByRole("Link", {name: "Shop"}).click();
await page.locator('app-card').filter({hasText:'Nokia Edge'}).getByRole("button").click();

})


test('action timeout of test and steplevel', async ({page})=>
{
    //test.setTimeout(10000) is used to set the maximum execution time for the entire test case
    test.setTimeout(10000)
    //Test level timeout is below
    page.setDefaultTimeout(10000);

await page.goto("https://rahulshettyacademy.com/angularpractice/");
await page.getByLabel('Check me out if you Love IceCreams!').click();
await page.getByLabel('Employed').check();
await page.getByLabel('Gender').selectOption("Female");
//await page.getByLabel("Password").type("1234Abc");
await page.getByPlaceholder("Password").fill("1234Abc");

//Assertion step level timeout is below
await page.getByRole("Button",{name: "Submit"}).click({timeout: 10000});


await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();

await page.getByRole("Link", {name: "Shop"}).click();
await page.locator('app-card').filter({hasText:'Nokia Edge'}).getByRole("button").click();

})