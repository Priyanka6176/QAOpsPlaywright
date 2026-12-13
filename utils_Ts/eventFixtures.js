const base = require('@playwright/test');
const {request,expect}= require('@playwright/test');
const GMAIL_USER = { email: 'priyanka@yahoo.com', password: 'Test@123' };
const eventPayload={title:`TestingEvent_${Math.floor(Math.random() * 100000)}`,description:"testing",category:"Conference",venue:"test",city:"pune",eventDate:"2030-01-17T05:41:00.000Z",price:100,totalSeats:500}
const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const API_URL  = 'https://api.eventhub.rahulshettyacademy.com/api';
let token;
let eventId;




exports.customtest= base.test.extend({
    authenticatedPage: async({browser}, use)=>{
         const context= await browser.newContext();
            const page= await context.newPage();
       await page.goto(`${BASE_URL}/login`);
       await page.locator("[name='email']").fill(GMAIL_USER.email);
await page.locator("#password").fill(GMAIL_USER.password);
await page.locator("[type='submit']").click();
await page.waitForLoadState('networkidle');

        await use(page);
      //tear down
    //close dbconnections
    await context.close();


    },

    createEvent: async ({},use)=>
    {

    //Login API
        const apiContext = await request.newContext();
        const loginResponse= await apiContext.post(`${API_URL}/auth/login`,{
        
            data: GMAIL_USER
        })
        console.log("Status:", loginResponse.status());
        console.log("Response:",await loginResponse.json());
        await expect(loginResponse.ok()).toBeTruthy();
        const loginResponseJson=await loginResponse.json();
         token= loginResponseJson.token;
         console.log(token);
        
        
        const eventCreatResponse= await apiContext.post(`${API_URL}/events`,{
        headers: {
            Authorization: `Bearer ${token}`,
        'content-type':'application/json' },
        
        data: eventPayload,
        });
        const eventCreateResponseJson=await eventCreatResponse.json();
         eventId= eventCreateResponseJson.data.id;
         console.log(eventId);
 
        await use({token,eventId,eventPayload});

         //tear down
    //close dbconnections
    await apiContext.dispose();
 
  }


})