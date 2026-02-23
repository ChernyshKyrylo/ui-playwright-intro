import { test, expect } from '@playwright/test';

test.describe('Form Authentication', () => {

    test('Успішний логін з валідними даними', async ({ page }) => {
        //крок 1: відкрити сторінку логіну
        await page.goto('https://the-internet.herokuapp.com/login');

        //крок 2: ввести username
        await page.fill('#username', 'tomsmith');

        //крок 3: ввести password
        await page.fill('#password', 'SuperSecretPassword!');

        //крок 4: натиснути кнопку login
        await page.click('button[type="submit"]');

        //перевірки
        await expect(page).toHaveURL(/.*secure/);
        await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
        await expect(page.locator('a[href="/logout"]')).toBeVisible();
    });

    test('Невдалий логін з неправильним паролем', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/login');

        await page.fill('#username', 'tomsmith');
        await page.fill('#password', 'WrongPassword');
        await page.click('button[type="submit"]');

        //перевірки
        await expect(page.locator('#flash')).toContainText('Your password is invalid!');
        await expect(page).toHaveURL(/.*login/);
    });

});