const{test, expect} = require('@playwright/test');
const {customtest}= require('../utils/eventFixtures');
let eventPayload;
customtest('Verify event is displayed after creation', async ({authenticatedPage, createEvent})=>
{
await authenticatedPage.goto("https://eventhub.rahulshettyacademy.com/events");
console.log(await authenticatedPage.getByRole('heading', {
    name: createEvent.eventPayload.title}).innerText());
 await expect(
            authenticatedPage.getByRole('heading', {
                name: createEvent.eventPayload.title
            })
        ).toBeVisible();

})