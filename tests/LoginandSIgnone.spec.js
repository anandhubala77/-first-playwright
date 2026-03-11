// import test, { expect } from "@playwright/test";

// test("First Playwright test", async ({ browser }) => {
//   const context = await browser.newContext();
//   const page = await context.newPage();
//   const userName = page.locator("#username");
//   const signIn=page.locator
//   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

//   console.log(await page.title());
//   await userName.fill("rahulshetty");        // we can use fill insted of     type is depricated use fill
//   await page.locator("[type='password']").fill("learning");

//   await page.locator("#signInBtn").click(); //used for clicking

//   //wait
//   console.log(await page.locator("[style*='block']").textContent()); //text content will ientify the text// wait for element to be visible automattically

//   await userName.fill("");
//   await userName.fill("rahulshettyacademy");

// });
