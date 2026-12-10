import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const details = JSON.parse(
  readFileSync(path.join(__dirname, '..', 'test-data', 'demoqa-text-box.json'), 'utf8'),
);

test('submit and verify text box details', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');

  await page.locator('#userName').fill(details.fullName);
  await page.locator('#userEmail').fill(details.email);
  await page.locator('#currentAddress').fill(details.currentAddress);
  await page.locator('#permanentAddress').fill(details.permanentAddress);
  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page.getByText(`Name:${details.fullName}`, { exact: true })).toBeVisible();
  await expect(page.getByText(`Email:${details.email}`, { exact: true })).toBeVisible();
  await expect(
    page.getByText(`Current Address :${details.currentAddress}`, { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(`Permananet Address :${details.permanentAddress}`, { exact: true }),
  ).toBeVisible();
});
