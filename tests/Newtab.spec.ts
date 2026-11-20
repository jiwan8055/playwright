import{test,expect}from '@playwright/test';

test('Newtab', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');

  const newTabPromise = page.context().waitForEvent('page');

  await page.click('button[onclick="myFunction()"]');

  const newTab = await newTabPromise;
  await newTab.waitForLoadState();

  await expect(newTab).toHaveURL('https://www.pavantestingtools.com/');

  await newTab.close();
  await page.bringToFront();
});