const { test, expect } = require('@playwright/test');
const data = require('../test-data/orangehrm-add-employee.json');
const { readKeyValueSheet } = require('../utils/excel');

test('OrangeHRM - login as Admin, add an employee via PIM and save', async ({ page }) => {
  const { employeeIdLength } = data.employee;
  // Employee name comes from test-data/addemp.xlsx (column A = label, column B = value)
  const excel = await readKeyValueSheet('test-data/addemp.xlsx');
  const firstName = excel.firstname;
  const lastName = excel.lastname ?? excel.latname; // the sheet currently spells the label "latname"
  // The demo site is shared, so a fixed Employee Id would eventually collide ("Employee Id already exists").
  const employeeId = String(Math.floor(Math.random() * 10 ** employeeIdLength)).padStart(employeeIdLength, '0');

  // Login
  await page.goto(`${data.baseUrl}/web/index.php/auth/login`);
  await page.getByRole('textbox', { name: 'Username' }).fill(data.login.username);
  await page.getByRole('textbox', { name: 'Password' }).fill(data.login.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  // PIM > Add
  await page.getByRole('link', { name: 'PIM' }).click();
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('heading', { name: 'Add Employee' })).toBeVisible();

  // Employee details
  await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
  await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
  const idInput = page.locator('.oxd-input-group').filter({ hasText: 'Employee Id' }).locator('input');
  await idInput.fill(employeeId);

  // Save
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText(data.expected.savedToast)).toBeVisible();
  await expect(page).toHaveURL(/viewPersonalDetails\/empNumber\/\d+/);
  await expect(page.getByRole('heading', { name: `${firstName} ${lastName}` })).toBeVisible();

  // Save the Personal Details section (first Save button on the page)
  await page.getByRole('button', { name: 'Save' }).first().click();
  await expect(page.getByText(data.expected.updatedToast).first()).toBeVisible();

  console.log(`Created employee: ${firstName} ${lastName}, Employee Id ${employeeId}`);
});
