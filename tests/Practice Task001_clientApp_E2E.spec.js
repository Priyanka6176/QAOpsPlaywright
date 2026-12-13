const { test, expect } = require('@playwright/test');

test('signin to client page and fetch all product names', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    const productName = "iphone 13 pro";
    const userName = page.locator("#userEmail");
    const email = "priyankaindulkar032@gmail.com";
    const password = page.locator("#userPassword");
    const allCards = page.locator("div.card-body");

    await userName.fill(email);
    await password.fill("Priyanka@6176");
    await page.locator("[name='login']").click();

    //await expect(page.locator("[href*=qa-career-accelerator-job-ready]")).toHaveAttribute("class", "blinkingText");

    await allCards.first().waitFor();
    console.log(await allCards.allTextContents());

    const countOfProduct = await allCards.count();

    for (let i = 0; i < countOfProduct; i++) {
        const name = (await allCards.nth(i).locator("b").textContent()).trim().toLowerCase();

        if (name === productName) {
            await allCards.nth(i).locator("text=Add To Cart").click();
            break;
        }
    }

    await page.locator("[routerlink*='cart']").click();
    await page.locator('[class="cart"]').last().waitFor();

    await expect(page.locator("h3:has-text('IPHONE 13 PRO')")).toBeVisible();

    await page.locator("text=checkout").click();

    await page.locator("[placeholder*='Country']")
        .pressSequentially("ind", { delay: 150 });

    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();

    const optionCount = await dropdown.locator("button").count();

    for (let i = 0; i < optionCount; ++i) {
        const text = await dropdown.locator("button").nth(i).textContent();

        if (text.trim() === "India") {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    await expect(page.locator('.user__name [type="text"]').first())
        .toHaveText(email);

    await page.locator(".action__submit").click();

    await expect(page.locator(".hero-primary"))
        .toContainText("Thankyou for the order.");

    const orderId = (await page.locator(".em-spacer-1 .ng-star-inserted").textContent()).trim();

    console.log(orderId);

    // My Orders

    await page.locator("[routerlink*=myorders]").first().click();
    await page.locator("table").waitFor();

    const rowOrderId = page.locator("tbody tr");

    for (let i = 0; i < await rowOrderId.count(); ++i) {

        const orderIdDetails = (await rowOrderId.nth(i).locator("th").textContent()).trim();

        if (orderId.includes(orderIdDetails)) {
            await rowOrderId.nth(i).locator("button").first().click();
            break;
        }
    }

    const orderIdDetails = (await page.locator(".col-text").textContent()).trim();

    expect(orderId.includes(orderIdDetails)).toBeTruthy();

    await expect(page.locator('div:has-text(" Billing Address ") ~ .text').first())
        .toHaveText(email);

    await expect(page.locator('div:has-text(" Billing Address ") ~ .text').last())
        .toContainText("India");

});