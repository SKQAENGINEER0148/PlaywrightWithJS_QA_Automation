const { test, expect } = require('@playwright/test');

/**
 * TEST 1: Manual Context Handling
 * Use this when you need to manage multiple browser instances or clear cookies/storage mid-test.
 */
test('Browser context playwright test case', async ({ browser }) => { 
  // browser is a global fixture; newContext() creates a fresh "incognito" style session
  const context = await browser.newContext();  
  const page = await context.newPage();        // Creates a blank page in that specific session

  await page.goto("https://rahulshettyacademy.com/AutomationPractice/"); 
});

/**
 * TEST 2: The 'Page' Fixture
 * Most common approach. Playwright handles context creation and cleanup automatically.
 */
test('Page Playwright Test Case', async ({ page }) => { 
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/"); 
  
  // Note: page.title() is a method, so we use () and await it
  console.log(await page.title()); 
  
  // 'toHaveTitle' is a web-first assertion that retries until the title matches
  await expect(page).toHaveTitle("Practice Page");
});

/**
 * TEST 3: Handling Invalid States
 * Demonstrates text extraction and partial text assertions.
 */
test.only('User Login-Invalid Credentials', async ({ page }) => { 
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/"); 
  
  // .fill() clears the existing text and types the new value
  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("input[type=password]").fill("Learning@830$3mK");
  
  // Selecting from a static <select> dropdown by value
  await page.locator("select[class=form-control]").selectOption("stud");
  await page.locator("#signInBtn").click();

  // textContent() extracts the string. Note: It may include hidden whitespace.
  const errorMsg = await page.locator("[style*='block']").textContent();
  console.log(errorMsg);

  // Asserting that the error element contains a specific substring
  await expect(page.locator("[style*='block']")).toContainText(errorMsg);
});

/**
 * TEST 4: UI Element Interactions
 * Covers Radio buttons, Checkboxes, and Nth-element selection.
 */
test('User Login', async ({ page }) => { 
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/"); 

  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("input[type=password]").fill("Learning@830$3mK2");

  // .nth(1) selects the 2nd matching element (index starts at 0)
  await page.locator(".checkmark").nth(1).check();
  await page.locator("#okayBtn").click();
  
  // Boolean assertion: check if the radio/checkbox is active
  await expect(page.locator(".checkmark").nth(1)).toBeChecked();

  await page.locator("select[class=form-control]").selectOption("stud");
  await expect(page.locator("select[class=form-control]")).toHaveValue("stud");

  // Check and Uncheck logic
  await page.locator("#terms").check();
  await expect(page.locator("#terms")).toBeChecked();
  await page.locator("#terms").uncheck();
  
  // Alternative boolean check using isChecked() (returns true/false)
  expect(await page.locator("#terms").isChecked()).toBeFalsy();

  await page.locator("#signInBtn").click();

  // Chaining locators: finds 'a' tag inside '.card-body'
  const productName = await page.locator(".card-body a").nth(0).textContent();
  expect(productName).toBe("iphone X");
});

/**
 * TEST 5: Event-Based Async Handling
 * Crucial for links that open in new tabs/windows.
 */
test("Easy Child Window Handling", async ({ page, context }) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    // 1. Prepare the listener (No 'await' here!)
    // This sets up a "trap" to catch the next page event triggered in this context
    const pagePromise = context.waitForEvent('page');

    // 2. Trigger the action that opens the new tab
    await page.locator(".blinkingText[href='https://rahulshettyacademy.com/documents-request']").click();

    // 3. Await the promise to resolve into the 'newPage' object
    // This ensures your script doesn't move forward until the tab is actually open
    const newPage = await pagePromise;

    // 4. Switch focus: all actions now use 'newPage' instead of 'page'
    const text = await newPage.locator(".im-para.red").textContent();
    
    console.log(text);
});
