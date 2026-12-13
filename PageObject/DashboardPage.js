 class DashboardPage{

    constructor(page){

       
       this.products= page.locator('.card-body');
       this.cardTitles= page.locator('.card-body b');
       this.cart=page.locator("[routerLink*='cart']")
    }
    async searchProductAddCart(productName){
        await this.cardTitles.first().waitFor(); // alternate way if first one is not working
        console.log(await this.cardTitles.allTextContents());
        const count= await this.cardTitles.count();
        for(let i=0 ; i< count; ++i)
        {
            if(await this.products.nth(i).locator("b").textContent()===productName)
            {
            await this.products.nth(i).locator('text= Add To Cart').click();
            break;
            }
        }
        
    }
    async navigateToCart(){
        await this.cart.click();
    }
 }

 module.exports= DashboardPage;