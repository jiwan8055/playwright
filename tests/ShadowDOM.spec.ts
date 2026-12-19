import { test, expect } from '@playwright/test';
import { PlaywrightPracticePage } from './pages/PlaywrightPracticePage';

test('Shadow DOM', async ({ page }) => {
  const practicePage = new PlaywrightPracticePage(page);
  await practicePage.open();

  await practicePage.scrollToShadowDom();

  await practicePage.fillShadowText('Playwright');
  await expect(await practicePage.shadowTextValue()).toBe('Playwright');

  await practicePage.checkShadowCheckbox();
  await expect(await practicePage.shadowCheckboxIsChecked()).toBe(true);

  await practicePage.uploadShadowFile('testData/Upload.jpg');
  await expect(await practicePage.shadowFileCount()).toBe(1);
})