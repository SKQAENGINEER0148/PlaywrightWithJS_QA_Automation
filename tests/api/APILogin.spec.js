import { test, expect } from '@playwright/test';

test('API Login Test', async ({ request }) => {
  const response = await request.post('https://rahulshettyacademy.com/api/ecom/auth/login', {
    data: {
      userEmail: "rahulshetty@gmail.com",
      userPassword: "Iamking@000"
    }
  });
  
  // Verify status code
  expect(response.status()).toBe(200);
  
  // Verify response body message
  const responseBody = await response.json();
  expect(responseBody.message).toBe("Login Successfully");
});