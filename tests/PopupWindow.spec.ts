import{test,expect}from '@playwright/test';

test('Newtab', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');

  const popupPromise = page.context().waitForEvent('page');
    await page.click('button[onclick="return popup()"]');

  const popup = await popupPromise;
  await popup.waitForLoadState();
  await expect(popup).toHaveURL('https://www.selenium.dev/');
  await popup.waitForEvent('close');
})