import { test, expect } from '@playwright/test';
import { PlaywrightPracticePage } from './pages/PlaywrightPracticePage';

test('Newtab', async ({ page }) => {
  const practicePage = new PlaywrightPracticePage(page);
  await practicePage.open();

  const popup = await practicePage.openPopup();
  await popup.waitForLoadState();
  await expect(popup).toHaveURL('https://www.selenium.dev/');
  await popup.waitForEvent('close');
})