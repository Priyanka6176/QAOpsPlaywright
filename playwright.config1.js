// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/** 
 * @see https://playwright.dev/docs/test-configuration
*/ 
module.exports = defineConfig({
  testDir: './tests',
  retries:1,
  workers:3,
 timeout: 40* 1000,
 expect: {
  timeout: 40* 1000,
 },

 reporter: 'html',
  projects:[{
    name:'chromium',
  use: {

  browserName :'chromium',
  headless: false,   // to see browser
  actionTimeout: 10000,
  navigationTimeout: 10000,
//...devices['Galaxy A55 landscape'],
launchOptions : {args: ['--start-maximized']},
          viewport : null,
          screenshot: 'only-on-failure',
         trace: 'retain-on-failure',//off, on
  },
  },{
  name:'webkit',
  use: {

  browserName :'webkit',
  headless: false,   // to see browser
  actionTimeout: 10000,
  navigationTimeout: 10000,
// ...devices['iPhone 15 Pro Max'],
 ignoreHTTPSErrors: true,
 //permissions:['geolocatoion'],

launchOptions : {args: ['--start-maximized']},
       //   viewport : {width:720,height:720},
          screenshot: 'only-on-failure',
         trace: 'retain-on-failure',//off, on
           video: 'retain-on-failure',
  },

 } ]


});

