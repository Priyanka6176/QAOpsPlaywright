const{test, expect} = require('@playwright/test');
const { log } = require('console');

test('signin to practice page and fetch the first and second product', async ({browser})=>
    // test.only >> Run only focused tests in the entire project.
{

const context= await browser.newContext();
const page= await context.newPage();
// We can store the locators in the below way; there is no need to add await here. 
// await is required only when performing actions on the locator, such as click, fill, or retrieving values
const userName= page.locator('#username');
const signIn= page.locator('#signInBtn');
const cardTitles= page.locator('.card-body a');

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log (await page.title());
await userName.fill("priyanka");
await page.locator('[type="password"]').fill("Learning@830$3mK2");
await signIn.click();
console.log(await page.locator('[style*="block"]').textContent());
await expect(page.locator('[style*="block"]')).toContainText("Incorrect");
await userName.fill("");  // erase the already filled field buy passing empty string
await userName.fill("rahulshettyacademy");
await signIn.click();

// if there are matching multiple elementes then we can use first() to access first element last() for the access to last and 
// nth(0) based on indexing 0- means first element
console.log(await cardTitles.first().textContent());
/*console.log(await cardTitles.nth(1).textContent());
console.log(await cardTitles.last().textContent());*/

/* If we use the below statement to fetch all titles, the test case may pass because no validation is being performed. 
 However, after sign-in, the main page takes around 3–5 seconds to load, and during that time the product cards are not loaded yet, 
 so it may return an empty array ([]). If we use the above statement instead, it waits properly and returns the correct output.
 Since Playwright has an auto-wait mechanism for textContent(), it waits for the element to be available before fetching the text.
 However, allTextContents() does not have the same waiting behavior.*/
const allTitles= await cardTitles.allTextContents();
console.log(allTitles);
})

test('UI Handles', async ({page})=>
{

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const userName= page.locator('#username');
const signIn= page.locator('#signInBtn');
const dropdown= page.locator('select.form-control');
const documentLink= page.locator("[href*='documents-request']");
const assessmentLink= page.locator("[href*='techsmarthire']");
await dropdown.selectOption("Consultant");
await page.locator('.radiotextsty').last().click();
await page.locator("#okayBtn").click();
//await page.pause();
console.log(await page.locator('.radiotextsty').last().isChecked()); // Checks whether it is selected (checked) or not
//Prints result in console (true / false)
await expect(page.locator('.radiotextsty').last()).toBeChecked();// Verifies that the last radio button is selected. If selected> pass if no> fail
await page.locator('#terms').click();
await expect(page.locator('#terms')).toBeChecked();// Checks if the checkbox is selected after clicking. If checked → Pass if not → fail
await page.locator('#terms').uncheck(); // Unchecks the checkbox.
expect(await page.locator('#terms').isChecked()).toBeFalsy();
/*Checks that checkbox is not selected

isChecked() returns:
true → checked
false → unchecked
toBeFalsy() means value should be false

So this verifies checkbox is unchecked. */

await expect(documentLink).toHaveAttribute("class","blinkingText");/*toHaveAttribute() Used to verify an element has a specific HTML attribute.
This line checks whether the element assessmentLink has a class attribute with value "blinkingText".*/
//await expect(assessmentLink).toHaveAttribute("class","blinkingText");

/*line 61 and 55 await is inside the bracket>> await is used when Playwright needs time to finish an action or return a result.
If the async(action) method is inside expect(), use await inside brackets; otherwise use it outside.*/

})

test('@Child window handles', async ({browser})=>

{
const context= await browser.newContext();
const page= await context.newPage();
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const documentLink= page.locator("[href*='documents-request']");
const userName= page.locator('#username');
const [newPage]= await Promise.all([
    context.waitForEvent('page'), // listen for any new page pending,rejected,fulfilled
    documentLink.click(),
]) // new page is opened
/*Explanation:

await → waits until both actions are completed.
Promise.all() runs both actions at the same time.
context.waitForEvent('page') waits for a new tab/page to open.
documentLink.click() clicks the link that opens the new page.
const [newPage] stores the newly opened page in the newPage variable.

Why use it?
It avoids missing the new page event by starting the wait before the click happens.


We use Promise.all() to perform both actions together — start waiting for the new page and click the link. 
This prevents Playwright from missing the page event if the new tab opens immediately after the click
*/ 

const text= await newPage.locator('.red').textContent();
console.log(text);
const arrayText= text.split("@");
const domain= arrayText[1].split(" ")[0];
/*
text.split("@")
Splits the text wherever @ is present and stores it in an array.

Example:
If text = "hello@test.com welcome"
then:

arrayText = ["hello", "test.com welcome"]
arrayText[1]
Gets the second part after @
→ "test.com welcome"
.split(" ")[0]
Splits that text by space and takes the first value. */
console.log(domain);
await page.locator('#username').fill(domain);

console.log(await page.locator('#username').inputValue());

/*inputValue() is used to get text from input fields, while textContent() is used to get text from normal elements like div, span, or p.

Why inputValue()?
-It gets the value entered inside an input box.
Why not textContent()?
-textContent() gets the visible text between HTML tags.

*/


})