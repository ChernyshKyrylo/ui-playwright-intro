import { test, expect } from '@playwright/test';

test.describe('JavaScript Alerts', () => {

    test('Робота з JavaScript Alert', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

        //налаштувати обробку alert
        page.on('dialog', async dialog => {
            expect(dialog.message()).toBe('I am a JS Alert');
            await dialog.accept();
        });

        //клікнути на кнопку JS Alert
        await page.click('button:has-text("Click for JS Alert")');

        //перевірити результат
        await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
    });

    test('Робота з JavaScript Confirm (OK)', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

        page.on('dialog', async dialog => {
            await dialog.accept();
        });

        await page.click('button:has-text("Click for JS Confirm")');

        await expect(page.locator('#result')).toHaveText('You clicked: Ok');
    });

    test('Робота з JavaScript Prompt', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

        page.on('dialog', async dialog => {
            await dialog.accept('Hello Playwright');
        });

        await page.click('button:has-text("Click for JS Prompt")');

        await expect(page.locator('#result')).toHaveText('You entered: Hello Playwright');
    });

});