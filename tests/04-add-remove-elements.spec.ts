import { test, expect } from '@playwright/test';

test.describe('Add/Remove Elements', () => {

    test('Додавання та видалення елементів', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');

        //додавання 3-х елементів
        await page.click('button:has-text("Add Element")');
        await page.click('button:has-text("Add Element")');
        await page.click('button:has-text("Add Element")');

        //перевірка, чи є 3 кнопки Delete
        const deleteButtons = page.locator('.added-manually');
        await expect(deleteButtons).toHaveCount(3);

        //видалення одного елементу
        await deleteButtons.first().click();

        //перевірка, чи залишилося 2 кнопки
        await expect(deleteButtons).toHaveCount(2);
    });

});