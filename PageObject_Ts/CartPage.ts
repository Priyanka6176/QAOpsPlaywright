import{test, expect, Locator,Page} from '@playwright/test';

export class CartPage{
   page: Page;
   carts: Locator;
   checkoutButton:Locator;
   Country: Locator;
   countryDropdown: Locator;
   usernameText: Locator;
   cvv: Locator;
   cardName: Locator;
   coupon: Locator;
   applyCouponButton: Locator;
   couponAppliedText: Locator;
   submitButton: Locator;

constructor(page: Page){
    this.page = page;
this.carts= page.locator(".cart li");
this.checkoutButton=page.locator("text=Checkout");
this.Country=page.locator("[placeholder*='Country']");
this.countryDropdown=page.locator(".ta-results");
this.usernameText=page.locator('.user__name [type="text"]');
this.cvv=page.locator('div:has-text("CVV Code ") ~ input[type="text"]');
this.cardName=page.locator('div:has-text("Name on Card ") ~ input[type="text"]');
this.coupon=page.locator('div:has-text("Apply Coupon ") ~ input[type="text"]');
this.applyCouponButton= page.locator('[type="submit"]');
this.couponAppliedText=page.locator('p.ng-star-inserted');
this.submitButton=page.locator(".action__submit ");

}
    // Dynamic product locator
getProductLocator(productName: string) {
        return this.page.locator(`h3:has-text("${productName}")`);
    }


     // Verify product
    async verifyProductIsDisplayed(productName: string) {
        await this.carts.first().waitFor();
        await expect(this.getProductLocator(productName)).toBeVisible();
    }

      // Click checkout
    async checkout() {
        await this.checkoutButton.click();
    }

    //// Select country
    async selectCountry(countryName: string){
await this.Country.pressSequentially("ind", { delay: 150 });
// Wait until country dropdown is visible
await this.countryDropdown.waitFor({ state: 'visible' });

    console.log("Country options:", await this.countryDropdown.allTextContents());

    console.log("Number of options:", await this.countryDropdown.count());

  await this.countryDropdown
        .getByText(countryName.trim(), {exact: true })
        .click();


  }

   // Verify username
    async verifyUsername(username: string) {
        await expect(this.usernameText.first()).toHaveText(username);
    }
    // Fill payment details
    async fillPaymentDetails() {
        await this.cvv.fill("123456");
        await this.cardName.fill("Testing");
        await this.coupon.fill("rahulshettyacademy");

        await this.applyCouponButton.click();

        await expect(this.couponAppliedText)
            .toHaveText("* Coupon Applied");
    }

    // Submit order
    async submitOrder() {
        await this.submitButton.click();
    }


}

