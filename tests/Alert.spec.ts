import { test, expect } from '@playwright/test';
import { PlaywrightPracticePage } from './pages/PlaywrightPracticePage';

test('Alert', async ({ page }) => {
  const practicePage = new PlaywrightPracticePage(page);
  const response = 'Hello Playwright';

  await practicePage.open();
  await practicePage.acceptPrompt(response);

  await expect(practicePage.promptResponse(response)).toBeVisible();
});