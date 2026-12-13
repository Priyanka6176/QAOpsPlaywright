import{test, expect, Locator,Page} from '@playwright/test';
export class OrderReviewPage{
page:Page;
thankuText: Locator;
orderId: Locator;
productname: Locator;
order: Locator;

    constructor(page: Page){
this.page=page;
this.thankuText=page.locator('.hero-primary');
this.orderId= page.locator(".em-spacer-1 .ng-star-inserted");
this.productname=page.locator("td[class*='line-item product-info-column'] div[class='title']");
this.order=page.locator("button[routerLink*='myorders']");
}

async orderDetailsAfterPlaced(productName: string){
await expect(this.thankuText).toHaveText("Thankyou for the order. ");
 const orderId = await this.orderId.textContent();
console.log(orderId);
await expect(this.productname.first()).toHaveText(productName);
return orderId;
}
async goToOrdersPage(){
    await this.order.click();
}

}
