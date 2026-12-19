import { test, expect } from '@playwright/test';
import { DemoBlazePage } from './pages/DemoBlazePage';

test('Locators', async ({ page }) => {
    const demoBlazePage = new DemoBlazePage(page);

    await demoBlazePage.open();
    await demoBlazePage.openLoginForm();

    await demoBlazePage.isLoginButtonDisabled();

    await demoBlazePage.login('12abc', 'test@123');

    await demoBlazePage.openFirstProduct();
    await expect(demoBlazePage.addToCartButtonLocator()).toBeVisible();
    await demoBlazePage.addFirstProductToCart();
    await demoBlazePage.close();
});
