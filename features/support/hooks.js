const { AfterStep, BeforeStep, Before, After,Status } = require('@cucumber/cucumber')
const{POManager}= require('../../PageObject/POManager');
const { chromium } = require('@playwright/test');
Before(async function () {

const browser=await chromium.launch({headless:false});
const context=await browser.newContext();
this.page=await context.newPage();
this.poManager = new POManager(this.page); 

})

BeforeStep({ tags: '@foo' }, function () {
  // This hook will be executed before all steps in a scenario with tag @foo
})

AfterStep(async function ({ result }) {
  // This hook will be executed after all steps, and take a screenshot on step failure
  if (result.status === Status.FAILED) {
    await this.page.screenshot({path: 'screenshot1.png'});
  }
})



After(function () {
  // perform some shared teardown
  console.log("I am last to execute");
})
