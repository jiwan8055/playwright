import{test,expect} from '@playwright/test';

test('Shadow DOM', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');

  await page.getByText('ShadowDOM').scrollIntoViewIfNeeded();

  await page.locator('#shadow_host input[type="text"]').fill('Playwright');
  await expect(await page.locator('#shadow_host input[type="text"]').evaluate((input: HTMLInputElement) => input.value)).toBe('Playwright');

  await page.locator('#shadow_host input[type="checkbox"]').check();
  await expect(await page.locator('#shadow_host input[type="checkbox"]').evaluate((input: HTMLInputElement) => input.checked)).toBe(true);

  await page.setInputFiles('#shadow_host input[type="file"]', 'testData/Upload.jpg');
  await expect(await page.locator('#shadow_host input[type="file"]').evaluate((input: HTMLInputElement) => input.files?.length)).toBe(1);

})