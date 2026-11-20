import { test, expect } from '@playwright/test';

test('Upload', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');

  // Upload single file
  await page.setInputFiles('input[type="file"]', 'testData/Upload.jpg');

  // Upload multiple files
  await page.setInputFiles('input[Id="multipleFilesInput"]', ['testData/Upload.jpg', 'testData/Upload1.jpg']);

  await expect(await page.locator('input[Id="multipleFilesInput"]').evaluate((input: HTMLInputElement) => input.files?.length)).toBe(2);

  await expect(await page.locator('//h2[text()="Static Web Table"]')).toBeVisible();

  // Clear selected files
 await page.locator('input[Id="multipleFilesInput"]').setInputFiles([]);

 await expect(await page.locator('input[Id="multipleFilesInput"]').evaluate((input: HTMLInputElement) => input.files?.length)).toBe(0);

})