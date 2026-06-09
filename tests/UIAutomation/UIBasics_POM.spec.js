import { test, expect } from '@playwright/test';
import { LoginPage } from '../../PageObjectModule/loginpage';

test('User Login', async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const loginPage = new LoginPage(page);
  
  // Use reusable login method
  await loginPage.login("rahulshettyacademy", "Learning@830$3mK2");

  // Checkbox
  await loginPage.checkmark.nth(1).check();
  await loginPage.okayBtn.click();
  expect(await loginPage.checkmark.nth(1)).toBeChecked();

  // Dropdown
  await loginPage.roleDropdown.selectOption("stud");
  expect(await loginPage.roleDropdown).toHaveValue("stud");

  // Checkbox
  await loginPage.termsCheckbox.check();
  expect(await loginPage.termsCheckbox).toBeChecked();
  await loginPage.termsCheckbox.uncheck();
  expect(await loginPage.termsCheckbox.isChecked()).toBeFalsy();

  // Click on Button
  await loginPage.signInBtn.click();

  // To verify the product title
  const productName = await loginPage.productTitle.nth(0).textContent();
  expect(productName).toBe("iphone X");
});



