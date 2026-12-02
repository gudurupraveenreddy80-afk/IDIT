import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('addgrades', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    //enter user name

   await page.getByRole('textbox', { name: 'Username' }).fill("Admin")

   //enter password
   await page.getByPlaceholder('Password').fill("admin123")
   // click on login button
   await page.getByRole('button', { name: 'Login' }).click();
   await page.locator('span').filter({ hasText: 'Admin' }).first().click();
   await page.getByText('Job', { exact: true }).click();
   await page.getByRole('menuitem', { name: 'Pay Grades' }).click();
   await page.getByRole('button', { name: 'Add' }).click();

   //enter the grade
   await page.locator("//div[@class='oxd-input-group oxd-input-field-bottom-space']//div//input[@class='oxd-input oxd-input--active']").fill(faker.person.firstName());
   await page.getByRole('button', { name: 'Save' }).click();
   //await page.getByRole('heading', { name: 'Add Pay Grade' }).toBeVisible();
   await expect(page.getByRole('heading', { name: 'Add Pay Grade' })).toBeVisible();


})