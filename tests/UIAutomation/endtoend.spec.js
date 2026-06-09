const { test, expect } = require('@playwright/test');

test('End To End-Product order',  async ({page})=>{   
await page.goto("https://rahulshettyacademy.com/client/");
await page.locator("#userEmail").fill("kadamlogin@gmail.com");
await page.locator("#userPassword").fill("Automation@0148");
await page.locator("#login").click();

//Add product to cart
await page.locator("button").filter({ hasText: 'Add To Cart' }).first().click();

await page.getByText('Cart', { exact: true }).click();

await expect(page.getByRole("heading", { name: "ADIDAS ORIGINAL" })).toContainText("ADIDAS ORIGINAL");

await page.getByRole('button', { name: 'Checkout' }).click()

await page.locator("input[value='4542 9931 9292 2293']").fill("1234 4567 8910 1111");

await page.locator("select[class='input ddl']").nth(0).selectOption('04')

await page.locator("select[class='input ddl']").nth(1).selectOption('27')

await page.locator("input[class='input txt']").nth(0).fill("001")

await page.locator("input[class='input txt']").nth(1).fill("Axis")

await page.getByRole('textbox', { name: 'Select Country' }).fill("435671")

await page.waitForTimeout(5000);



})
