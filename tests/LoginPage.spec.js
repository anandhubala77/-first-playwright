// import test, { expect } from "@playwright/test";
// import { log } from "node:console";

// test("First Playwright test", async ({ browser }) => {
//   const context = await browser.newContext();
//   const page = await context.newPage();

//   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
//   const userName = page.locator("#username");
//   const signIn = page.locator("#signInBtn");

//   console.log(await page.title());
//   await userName.fill("rahulshetty"); // we can use fill insted of     type is depricated use fill
//   await page.locator("[type='password']").fill("Learning@830$3mK2");

//   await signIn.click(); //used for clicking

//   //wait
//   console.log(await page.locator("[style*='block']").textContent()); //text content will ientify the text// wait for element to be visible automattically

//   await userName.fill("");
//   await userName.fill("rahulshettyacademy");

//   console.log(await page.locator(".card-title a").textContent());
// });





// test.only("First Playwright test2", async ({ browser }) => {
//   const context = await browser.newContext();
//   const page = await context.newPage();

//   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
//   const userName = page.locator("#username");
//   const signIn = page.locator("#signInBtn");
//   const cardTitles=page.locator(".card-body a"); 

//   console.log(await page.title());

//   await userName.fill("rahulshettyacademy");
                                 
//   await page.locator("[type='password']").fill("Learning@830$3mK2");

//   await signIn.click(); //used for clicking

  
//   //console.log(await page.locator("[style*='block']").textContent()); //text content will ientify the text// wait for element to be visible automattically

//  // await userName.fill("");    //used for clearing textbox

  

//   console.log(await page.locator(".card-title a").nth(0).textContent());
//    console.log(await page.locator(".card-title a").first().textContent());
//    const allTitles=await cardTitles.allTextContents()
//    console.log(allTitles);
   
   

// });