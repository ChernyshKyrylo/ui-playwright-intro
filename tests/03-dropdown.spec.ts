import { test, expect } from '@playwright/test';

test.describe('Dropdown', () => {

    test('Вибір опцій з випадаючого списку', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/dropdown');

        const dropdown = page.locator('#dropdown');

        //вибрати "Option 1"
        await dropdown.selectOption('1');
        await expect(dropdown).toHaveValue('1');

        //вибрати "Option 2"
        await dropdown.selectOption('2');
        await expect(dropdown).toHaveValue('2');
    });

});