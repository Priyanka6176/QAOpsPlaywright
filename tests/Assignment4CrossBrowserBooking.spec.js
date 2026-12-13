const{test, expect, request} = require('@playwright/test');

const BASE_URL = 'https://eventhub.rahulshettyacademy.com';
const API_URL  = 'https://api.eventhub.rahulshettyacademy.com/api';

const YAHOO_USER = { email: 'priyanka@gmail.com', password: 'Test@123' };
const GMAIL_USER = { email: 'priyanka@yahoo.com', password: 'Test@123' };
let token;
let eventId;
let yahooBookingId;
async function loginAs(page, GMAIL_USER){
await page.goto(`${BASE_URL}/login`);
await page.locator("[name='email']").fill(GMAIL_USER.email);
await page.locator("#password").fill(GMAIL_USER.password);
await page.locator("[type='submit']").click();
await page.waitForLoadState('networkidle');
}

test('Cross User Booking', async({ page, request})=>{
const yahooResponse= await request.post(`${API_URL}/auth/login`,{

    data: YAHOO_USER
})
console.log("Status:", yahooResponse.status());
console.log("Response:",await yahooResponse.json());
await expect(yahooResponse.ok()).toBeTruthy();
const yahooLoginResponseJson=await yahooResponse.json();
 token= yahooLoginResponseJson.token;
 console.log(token);

const eventResponse= await request.get(`${API_URL}/events`,{
headers: {
    Authorization: `Bearer ${token}` },
});
await expect(eventResponse.ok()).toBeTruthy();
const eventResponseJson=await eventResponse.json();
 eventId= eventResponseJson.data[0].id;
 console.log(eventId);

const eventCreatResponse= await request.post(`${API_URL}/events`,{
headers: {
    Authorization: `Bearer ${token}`,
'content-type':'application/json' },

data: {"title":"test","description":"testing","category":"Conference","venue":"test","city":"pune","eventDate":"2030-01-17T05:41:00.000Z","price":100,"totalSeats":500}
});

const eventCreatResponseJson=await eventCreatResponse.json();
 yahooBookingId= eventCreatResponseJson.data.id;
 console.log(yahooBookingId);


 await loginAs(page, GMAIL_USER);
 await page.goto(`${BASE_URL}/bookings/${yahooBookingId}`, { waitUntil: 'networkidle' });
await expect(page.getByText('Access Denied')).toBeVisible();
await expect(page.getByText('You are not authorized to view this booking')).toBeVisible();

})
