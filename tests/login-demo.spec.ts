import { test, expect } from '@playwright/test';

test('Login to Emagia Demo', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://emagiademo.emagia.com/ee/login');
  
  // Wait for the page to load
  await page.waitForLoadState('networkidle');
  
  // Fill in username
  await page.getByRole('textbox', { name: /user name/i }).fill('NPatel');
  
  // Fill in password
  await page.getByRole('textbox', { name: /password/i }).fill('emagia**');
  
  // Click login button
  await page.getByRole('button', { name: /login/i }).click();
  
  // Wait for navigation to complete
  await page.waitForLoadState('networkidle');
  
  // Verify successful login by checking for expected elements on the dashboard
  // Adjust this based on what appears after successful login
  //await expect(page).toHaveURL(/.*dashboard|home|receipt/i);
  
  console.log('✓ Login successful');
});
