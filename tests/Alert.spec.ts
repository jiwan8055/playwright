import{test,expect} from '@playwright/test';

test('Alert', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');

    page.on('dialog', async diaLog => {
        console.log(diaLog.message());
        await diaLog.accept("Hello Playwright");
    })

    await page.click('button[onclick="myFunctionPrompt()"]');
    await expect(page.getByText('Hello Playwright')).toBeVisible();
    

})