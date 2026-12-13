const{test, expect} = require('@playwright/test');
const { log } = require('console');

test('Full Booking flow', async ({browser})=>
    // test.only >> Run only focused tests in the entire project.
{

const context= await browser.newContext();
const page= await context.newPage();
const Events= page.locator('[data-testid="event-card"]');
const bookingCard= page.locator('#booking-card');
const EventName= `TestingEvent_${Math.floor(Math.random() * 100000)}`;
const BASE_URL = "https://eventhub.rahulshettyacademy.com";

await page.goto(`${BASE_URL}/login`);
console.log (await page.title());

await page.getByPlaceholder("you@email.com").fill("priyankaindulkar032@gmail.com");
await page.getByLabel("Password").fill("Priyanka@6176");
await page.locator("#login-btn").click();
await expect(page.locator('[href="/events"] span')).toHaveText('Browse Events →');
await page.getByRole("Button",{name: "Admin"}).click();
await page.locator('[href="/admin/events"]').first().click();
await page.locator("#event-title-input").fill(EventName);
await page.locator('[placeholder="Describe the event…"]').fill("testing");
await page.getByLabel("City").fill("Pune");
await page.getByLabel("Venue").fill("dummy");
await page.getByLabel('Event Date & Time').fill('2027-02-25T21:09');
await page.getByLabel("Price ($)").fill("100");
await page.getByLabel("Total Seats").fill("150");

await page.locator("#add-event-btn").click();

await expect(page.getByText("Event created!")).toBeVisible();
await page.locator('[data-testid="nav-events"]').click();
await page.locator("#event-card").first().waitFor();
expect( await page.locator("#event-card").first().isVisible());

console.log(await Events.allTextContents());
const count= await Events.count();

let selectedEvent;
let seatsBeforeBooking;
let seatText;


for (let i = 0; i < count; i++) {
    const eventCard = Events.nth(i);
     const eventText = (await eventCard.locator('h3').textContent()).trim();

    if (eventText === EventName) {
      
        selectedEvent = eventCard;
        await expect(selectedEvent).toBeVisible({timeout: 5000});

      seatText = await selectedEvent
    .locator('span')
    .filter({ hasText: 'seat' })
    .textContent();

console.log(seatText); // "50 seats available"

      seatsBeforeBooking = parseInt(seatText.match(/\d+/)[0], 10);

      /* Example: "50 seats available"
      
      What is /\d+/?
     \d = matches any digit (0-9)
      + = matches one or more digits
      /\d+/  >> this will return ["50"]
      match(/\d+/)[0]>>  result "50"
      parseInt(..., 10)>> parseInt("50", 10)>>
       "50" → String
        10 → Decimal number system (0–9)>> return 50
      
      */
      console.log(seatsBeforeBooking);
        break;
    }
}
await selectedEvent.locator('[data-testid="book-now-btn"]').click();

await expect(page.locator('#ticket-count')).toHaveText('1');
await page.getByLabel("Full Name").fill("Testing");
await page.getByLabel("Email").fill("Testing@gmail.com");
await page.getByPlaceholder("+91 98765 43210").fill("98765 43211");
await page.locator(".confirm-booking-btn").click();

await expect(page.locator('h3.text-xl')).toContainText("Booking Confirmed");
await expect(page.locator('h3.text-xl ~ p')).toHaveText("Your tickets are reserved.");
await expect(page.locator(".booking-ref")).toBeVisible();
const bookingReference= await page.locator(".booking-ref").textContent();
console.log(bookingReference);

await page.locator('[href="/bookings"] button').click();
 

await expect(page).toHaveURL(`${BASE_URL}/bookings`);


await expect (bookingCard.first()).toBeVisible();
const count1 = await bookingCard.count();

for (let i = 0; i < count1; i++) {
    

    const currentCard = bookingCard.nth(i);
    const  bookingRefId = (
    await page.locator(".booking-ref").first().textContent()
).trim();

console.log(bookingRefId);

     if (bookingRefId === bookingReference) {

        await expect(currentCard).toBeVisible();

        expect(bookingRefId).toBe(bookingReference);

        break;
    }}


await page.locator('[data-testid="nav-events"]').click();
await page.reload();
await page.locator("#event-card").first().waitFor();

const countAfterBooking = await Events.count();

for (let i = 0; i < countAfterBooking; i++) {

    const eventCard = Events.nth(i);
    const eventText = (await eventCard.locator('h3').textContent())?.trim();

    if (eventText === EventName) {

        selectedEvent = eventCard;

        await expect(selectedEvent).toBeVisible();

        seatText = await selectedEvent
            .locator('span')
            .filter({ hasText: 'seat' })
            .textContent();

        const seatsAfterBooking = parseInt(seatText.match(/\d+/)[0], 10);

        console.log("Before booking:", seatsBeforeBooking);
        console.log("After booking:", seatsAfterBooking);

        expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1);

        break;
    }

}
})