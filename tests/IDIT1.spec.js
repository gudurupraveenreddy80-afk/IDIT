
import { test, expect } from '@playwright/test';

test('Login', async ({ page }) => {

  await page.goto('https://idit-main-ciqa.swed.sapiensaiplatform.com/idit-web/web-framework/login.do')
await page.evaluate(() => { document.body.style.zoom = '0.9'; });
  await page.locator('//input[@id="UserName"]').fill('Administrator');
  await page.locator('//input[@id="Password"]').fill('1111');
  await page.locator('//button[@type="button"]').click();
  await page.locator('//a[@id="NewMainMenu"]').click()
  await page.locator('//a[@id="NewContactNewGenFromMenu_Link"]').click();


});