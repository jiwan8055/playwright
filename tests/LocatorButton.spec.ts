import { test, expect } from '@playwright/test';
import { OrangeHRMLoginPage } from './pages/OrangeHRMLoginPage';

test('Locator Button', async ({ page }) => {
    const loginPage = new OrangeHRMLoginPage(page);

    await loginPage.open();
    await expect(loginPage.getCompanyLogo()).toBeVisible();

    await loginPage.login('Admin', 'admin123');

    await expect(loginPage.userName).toHaveText('Admin');
});