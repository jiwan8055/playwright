import { test, expect } from '@playwright/test';
import { PlaywrightPracticePage } from './pages/PlaywrightPracticePage';

test('Newtab', async ({ page }) => {
  const practicePage = new PlaywrightPracticePage(page);
  await practicePage.open();

  const newTab = await practicePage.openNewTab();

  await newTab.waitForLoadState();

  await expect(newTab).toHaveURL('https://www.pavantestingtools.com/');

  await newTab.close();
  await page.bringToFront();
});