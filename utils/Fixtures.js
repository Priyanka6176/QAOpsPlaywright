const base = require('@playwright/test');
const {request}= require('@playwright/test');
const loginPayload={userEmail:"priyankaindulkar032@gmail.com",userPassword:"Priyanka@6176"};
const orderPayload={orders:[{country:"Cambodia",productOrderedId:"6960eae1c941646b7a8b3ed3"}]}


exports.customTest= base.test.extend({
    authenticatedPage: async({browser}, use)=>{
         const context= await browser.newContext();
            const page= await context.newPage();
          const email= page.locator('#userEmail');
        const pwd= page.locator('#userPassword');
        const loginBtn= page.locator('[name="login"]');
        
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        await email.fill("priyankaindulkar032@gmail.com");
        await pwd.fill("Priyanka@6176");
        await loginBtn.click();
       // await page.waitForLoadState('networkidle');

        await use(page);
      //tear down
    //close dbconnections
    await context.close();


    },

    createOrder: async ({},use)=>
    {

    //Login API
        const apiContext = await request.newContext();
        const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data:loginPayload
        })//200,201,
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        console.log(token);
    
        //Create Order API
        const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data : orderPayload,
            headers:{
                        'Authorization' :token,
                        'Content-Type'  : 'application/json'
                    },
        })
        const orderResponseJson = await orderResponse.json();
        console.log(orderResponseJson);
        const orderId = orderResponseJson.orders[0];
 
        await use({token,orderId});

         //tear down
    //close dbconnections
    await apiContext.dispose();
 
  },
    testDataForOrder : {
 
    productName : 'ADIDAS ORIGINAL'
    
 
  }


})