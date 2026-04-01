const { test, expect } = require('@playwright/test');

test('Browser context playwright test case', async ({ browser }) => { // browser - global fixture

  const context = await browser.newContext();  // Open new browser context (new instance)
  const page = await context.newPage();        // Open a new page inside the context

  await page.goto("https://rahulshettyacademy.com/AutomationPractice/"); // Navigate to URL

});



// page - default fixture
test('Page Playwright Test Case', async ({ page }) => { // page - default fixture
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/"); // Navigate to URL
  //Get the title
 console.log(await page.title)
 await expect(page).toHaveTitle("Practice Page")
});


test('User Login-Invalid Credentials', async ({ page }) => { // page - default fixture
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/"); // Navigate to URL
  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("input[type=password]").fill("Learning@830$3mK");
  await page.locator("select[class=form-control]").selectOption("stud");
  await page.locator("#signInBtn").click();
  const errorMsg = await page.locator("[style*='block']").textContent();
  console.log(errorMsg);
  expect(await page.locator("[style*='block']")).toContainText('Incorrect username/password.')
})

test('User Login', async ({ page }) => { // page - default fixture
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/"); // Navigate to URL

  //Type the text into textbox
  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("input[type=password]").fill("Learning@830$3mK2");

  //Checkbox
  await page.locator(".checkmark").nth(1).check();
  await page.locator("#okayBtn").click()
  expect(await page.locator(".checkmark").nth(1)).toBeChecked()

  //Dropdown
  await page.locator("select[class=form-control]").selectOption("stud");
  expect(await page.locator("select[class=form-control]")).toHaveValue("stud")

  //Checkbox
  await page.locator("#terms").check()
  expect(await page.locator("#terms")).toBeChecked()
  await page.locator("#terms").uncheck()
  expect(await page.locator("#terms").isChecked()).toBeFalsy()

  //Click on Button
  await page.locator("#signInBtn").click();

  //To verify the product title
  const productName = await page.locator(".card-body a").nth(0).textContent()
  expect(productName).toBe("iphone X")

});

test("Easy Child Window Handling", async ({ page, context }) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    // 1. Prepare the listener (No 'await' here yet!)
    // This tells Playwright: "Get ready, a new tab is coming."
    const pagePromise = context.waitForEvent('page');

    // 2. Click the link that opens the new tab
    await page.locator(".blinkingText[href='https://rahulshettyacademy.com/documents-request']").click();

    // 3. Now 'await' the promise to catch the new page object
    const newPage = await pagePromise;

    // 4. Use 'newPage' to grab text from the child window
    const text = await newPage.locator(".im-para.red").textContent();
    
   console.log(text);
})


