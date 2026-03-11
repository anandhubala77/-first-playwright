import test, { expect } from '@playwright/test';


test('First Playwright test',async ({browser})=>{
    const context=await browser.newContext();git 
    const page=await context.newPage();

   
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/")

   console.log(await page.title());
   await page.locator('#username').fill('rahulshetty'); // type is depricated use fill
   await page.locator("[type='password']").fill('learning'); 

   await page.locator('#signInBtn').click();//used for clicking

   //wait
  console.log( await page.locator("[style*='block']").textContent());  //text content will ientify the text// wait for element to be visible automattically


    
});