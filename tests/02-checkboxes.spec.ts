import { test, expect } from '@playwright/test';

test.describe('Checkboxes', () => {

    test('Перевірка та зняття галочок', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/checkboxes');

        const checkbox1 = page.locator('input[type="checkbox"]').nth(0);
        const checkbox2 = page.locator('input[type="checkbox"]').nth(1);

        //сheckbox 1 спочатку не вибраний
        await expect(checkbox1).not.toBeChecked();

        //сheckbox 2 спочатку вибраний
        await expect(checkbox2).toBeChecked();

        //вибрати checkbox 1
        await checkbox1.check();
        await expect(checkbox1).toBeChecked();

        //зняти вибір з checkbox 2
        await checkbox2.uncheck();
        await expect(checkbox2).not.toBeChecked();
    });

});