
import{test, expect, Locator,Page} from '@playwright/test';
export class OrderHistoryPage{
page:Page;
orderTable:Locator;
row: Locator;
orderIdDetails: Locator;
orderUserDetails:Locator

    constructor(page: Page){
this.page=page;
this.orderTable=page.locator("tbody");
this.row=page.locator("tbody tr");
this.orderIdDetails=page.locator(".col-text");
this.orderUserDetails=page.locator('div:has-text(" Billing Address ") ~ .text');
    }

async searchOrderAndSelect(orderId: any){
    await this.orderTable.waitFor();
const rows= await this.row;
for(let j= 0; j<await rows.count(); ++j)
    {
    const rowOrderId=  await rows.nth(j).locator("th").textContent();
    if(orderId.includes(rowOrderId))
        {
        await rows.nth(j).locator("button").first().click();
        break;
    }
}
}

async getOrderId()
{
    return await this.orderIdDetails.textContent();
}
 
}
