import { test, expect } from '@playwright/test';
import { PlaywrightPracticePage } from './pages/PlaywrightPracticePage';

test('Upload', async ({ page }) => {
  const practicePage = new PlaywrightPracticePage(page);
  await practicePage.open();

  // Upload single file
  await practicePage.uploadSingleFile('testData/Upload.jpg');

  // Upload multiple files
  await practicePage.uploadMultipleFiles(['testData/Upload.jpg', 'testData/Upload1.jpg']);

  await expect(await practicePage.multipleFileCount()).toBe(2);

  await expect(practicePage.staticWebTable()).toBeVisible();

  // Clear selected files
  await practicePage.clearMultipleFiles();
  await expect(await practicePage.multipleFileCount()).toBe(0);
})