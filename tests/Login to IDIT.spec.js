import { test, expect } from '@playwright/test';

test('Login', async ({ page }) => {
  await page.goto('https://absa-absa-aic-bau-ci-qa.idit.sapiens.com/idit-web/web_security_manager/organizationUnitsList.do');
  await page.getByRole('textbox', { name: '* User name:' }).click();
  await page.getByRole('textbox', { name: '* User name:' }).fill('administrator');
  await page.getByRole('textbox', { name: '* Password:' }).click();
  await page.getByRole('textbox', { name: '* Password:' }).fill('1111');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Sessions' }).click();
});

test('test', async ({ page }) => {
  await page.goto('https://absa-absa-aic-bau-ci-qa.idit.sapiens.com/idit-web/web_security_manager/organizationUnitsList.do');
  await page.getByRole('textbox', { name: '* User name:' }).click();
  await page.getByRole('textbox', { name: '* User name:' }).fill('administrator');
  await page.getByRole('textbox', { name: '* User name:' }).press('Tab');
  await page.getByRole('textbox', { name: '* Password:' }).fill('11');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('The username/password')).toBeVisible();
});