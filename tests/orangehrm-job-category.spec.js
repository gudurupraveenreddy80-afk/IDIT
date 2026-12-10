import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const testData = JSON.parse(
  readFileSync(path.join(__dirname, '..', 'test-data', 'orangehrm-job-category.json'), 'utf8'),
);

test('create and verify an OrangeHRM job category', async ({ page }) => {
  const jobCategoryName = `${testData.jobCategoryNamePrefix} ${Date.now()}`;

  await page.goto(`${testData.baseUrl}/web/index.php/auth/login`);
  await page.getByRole('textbox', { name: 'Username' }).fill(testData.username);
  await page.getByRole('textbox', { name: 'Password' }).fill(testData.password);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/\/dashboard\/index$/);

  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Job', { exact: true }).click();
  await page.getByRole('menuitem', { name: 'Job Categories' }).click();
  await page.getByRole('button', { name: 'Add' }).click();

  await page.locator('form').getByRole('textbox').fill(jobCategoryName);
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.getByText('Successfully Saved', { exact: true })).toBeVisible();
  await expect(page.getByRole('cell', { name: jobCategoryName, exact: true })).toBeVisible();
});
