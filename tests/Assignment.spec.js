import test from "@playwright/test";

test("sign IN", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/client/#/auth/register");

  const Name = page.locator("#firstName");
  const LastName = page.locator("#lastName");
  const userEmail = page.locator("#userEmail");
  const userMobile = page.locator("#userMobile");

  await Name.fill("Akshay");
  await LastName.fill("Bhosale");
  await userEmail.fill("akb2gmail.com");

  await userMobile.fill("1234567890");
  await page.selectOption(".custom-select", "2: Student");

  await page.locator("input[value='Male']").check;

  await page.locator("#userPassword").fill("Akb@123456");
  await page.locator("#confirmPassword").fill("Akb@123456");

  await page.check("[type='checkbox']");

  await page.locator("#login").click();

  const inputs = await page.locator('input[type="text"]').all();

  for (const input of inputs) {
    await input.fill("");
  }
});

test.only("assignment", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  console.log(await page.locator(".login-title").textContent());

  const userName = page.locator("#userEmail");
  const SignIn = page.locator("#login");
  await userName.fill("akb1@gmail.com");
  
  await page.locator("#userPassword").fill("Akb@123456");

  await SignIn.click();
  await userName.fill("");

  const cardTitles=page.locator(".card-body h5");


  console.log(await page.locator(".card-body h5").nth(0).textContent());
  const allTtiles=await cardTitles.allTextContents()
   console.log(allTtiles);
 

  
  


});
