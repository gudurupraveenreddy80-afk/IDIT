const { test, expect } = require('@playwright/test');

import creds from '../../testdata/login1.json'

const employees={
    emp1: {firstName:"Raju",lastName:"Kumar"},
    emp2: {firstName:"Ramesh",lastName:"Kumar"},
    emp3: {firstName:"Praveen",lastName:"g"}
}

for (let employee in employees) {
test(`OrangeHRM - add an employees${employee}`, async ({ page }) => {
  test.setTimeout(120000); // the demo site can be slow

  // Launch the URL and login as Admin
  await page.goto('https://opensource-demo.orangehrmlive.com');
  await page.getByRole('textbox', { name: 'Username' }).fill(creds.Username);
  await page.getByRole('textbox', { name: 'Password' }).fill(creds.Password);
  await page.getByRole('button', { name: 'Login' }).click();

  // Click on PIM
  await page.getByRole('link', { name: 'PIM' }).click();

  // Click on "Add Employee" on the top menu
  await page.getByRole('link', { name: 'Add Employee' }).click();

  // Enter first name and last name, then Save
  await page.getByRole('textbox', { name: 'First Name' }).fill(employees[employee].firstName);
  await page.getByRole('textbox', { name: 'Last Name' }).fill(employees[employee].lastName);
  await page.getByRole('button', { name: 'Save' }).click();

  // Verify the newly added name
  await expect(page.getByRole('heading', { name: 'Marcus Holloway' })).toBeVisible({ timeout: 60000 });
})
};
