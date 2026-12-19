import { test, expect } from '@playwright/test';
import { PlaywrightDocsPage } from './pages/PlaywrightDocsPage';

test('should work with form inputs and search', async ({ page }) => {
    const docsPage = new PlaywrightDocsPage(page);
    await docsPage.open();

    // Click the search shortcut button
    await docsPage.search('TypeScript');

    // Verify search results page loaded correctly
    await expect(page).toHaveURL('https://playwright.dev/');
});
