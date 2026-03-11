// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
   timeout: 5*5000, // every step 
   expect:{
    timeout: 3*5000, // assertion timeout
   },
   reporter:'html', // give html report after execution of test cases
  
   

  use: {
    browserName:'chromium',
    headless:true, // to see the browser while execution
    

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

 
  

});