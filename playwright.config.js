// @ts-check
const { defineConfig } = require('@playwright/test');

/** 
 * @see https://playwright.dev/docs/test-configuration
*/ 
module.exports = defineConfig({
  testDir: './tests',
  retries:1,
 timeout: 40* 1000,
 expect: {
  timeout: 40* 1000,
 },

 reporter: 'html',
  use: {

  browserName :'chromium',
  headless: false,   // to see browser
  actionTimeout: 10000,
  navigationTimeout: 10000,

launchOptions : {args: ['--start-maximized']},
          viewport : null,
          screenshot: 'on',
         trace: 'retain-on-failure',//off, on
  },


});

