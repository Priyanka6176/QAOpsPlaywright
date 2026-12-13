const{test, expect} = require('@playwright/test');

test.describe.configure({mode:'serial'})
test("Screenshot",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path: 'partialSS.png'})
    await page.locator("#hide-textbox").click();
    await page.screenshot({path: 'fullPage.png'})
    await expect(page.locator("#displayed-text")).toBeHidden();
})
test.skip("Screenshot and visual testing",async({page})=>{
    await page.goto("https://google.com");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
})