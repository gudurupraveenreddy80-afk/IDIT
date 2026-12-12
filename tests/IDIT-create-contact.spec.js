const { test, expect } = require('@playwright/test');
const data = require('../test-data/idit-create-contact.json');

const sel = (id) => `[id="${id}"]`;

test('IDITy t - create a Person contact and validate success message', async ({ page }) => {
  // Login (password from env, falls back to the CI QA default)
  await page.goto(data.baseUrl);
  await page.getByRole('textbox', { name: '* User name:' }).fill(data.login.username);
  await page.getByRole('textbox', { name: '* Password:' }).fill(process.env.IDIT_PASSWORD || '1111');
  await page.getByRole('textbox', { name: '* Password:' }).press('Enter'); // Login button can be off-screen
  await expect(page.getByRole('link', { name: 'New' })).toBeVisible();

  // New > New Contact
  await page.getByRole('link', { name: 'New' }).click();
  await page.getByRole('link', { name: 'New Contact' }).click();

  // General details. Person Type reloads the form, so set it first.
  const c = data.contact;
  await page.locator(sel('IDITForm@entityTypeVO@id')).selectOption(c.personType);
  await expect(page.locator(sel('IDITForm@mdmSubtype@id'))).toBeAttached();
  await page.getByRole('textbox', { name: 'Area Code' }).fill(c.areaCode); // text box until Telephone Type is set
  await page.getByRole('textbox', { name: '* Last/Company Name' }).fill(c.lastName);
  await page.getByRole('textbox', { name: '* First Name' }).fill(c.firstName);
  await page.getByRole('combobox', { name: '* Language' }).selectOption(c.language);
  await page.getByRole('combobox', { name: 'Fleet Account Manager' }).selectOption(c.fleetAccountManager);
  await page.getByRole('textbox', { name: 'Date of Birth' }).fill(c.dateOfBirth);
  await page.getByRole('combobox', { name: 'Gender' }).selectOption(c.gender);
  await page.locator(sel('IDITForm@mdmSubtype@id')).selectOption(c.subtype);
  await page.getByRole('combobox', { name: '* Contact Role' }).selectOption(c.contactRole);
  await page.getByRole('combobox', { name: 'Telephone Type' }).selectOption(c.telephoneType);
  await page.getByRole('textbox', { name: '* Telephone Number' }).fill(c.telephoneNumber);

  await page.getByRole('button', { name: 'Next' }).click();

  // Additional data tab
  await page.getByText('Additional data', { exact: true }).click();
  const a = data.additionalData;
  await page.locator(sel('IDITForm@vatTypeVO@id')).selectOption(a.vatType);
  await page.locator(sel('IDITForm@children')).fill(a.numberOfChildren);
  await page.locator(sel('IDITForm@birthCountryVO@id')).selectOption(a.placeOfBirth);
  await page.locator(sel('IDITForm@nationality@id')).selectOption(a.nationality);
  await page.locator(sel('IDITForm@professionVO@id')).selectOption(a.profession);
  await page.locator(sel('IDITForm@educationVO@id')).selectOption(a.education);
  await page.locator(sel('IDITForm@residenceCountry@id')).selectOption(a.residenceCountry);

  // Identifier row. Country must be picked through the select2 UI or it is not committed.
  const i = data.identifier;
  await page.locator(sel('IDITForm@contactIdentifier|New')).click();
  await page.locator(sel('IDITForm@contactIdentifier|1@idType@id')).selectOption(i.type);
  const value = page.locator(sel('IDITForm@contactIdentifier|1@idValue'));
  await value.click();
  await value.pressSequentially(i.value);

  // Country must be picked through the select2 dropdown to be committed.
  await value.press('Tab'); // moves focus to the Country select2 and commits Value
  await page.keyboard.press('Enter'); // opens the Country list
  await page.keyboard.type(i.country); // the open list has focus
  await page.keyboard.press('Enter');
  await page.getByText('Identifiers', { exact: true }).click(); // blur to commit the row
  await expect(page.locator('tr.jqgrow').filter({ hasText: i.country })).toBeVisible();

  // Capture the contact id from the title ("Daniel Mercer , # 42")
  const title = page.getByText(new RegExp(`${c.firstName} ${c.lastName}\\s*,\\s*#\\s*\\d+`)).locator('visible=true').first();
  const contactId = (await title.innerText()).match(/#\s*(\d+)/)[1];

  // Finish and validate
  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page.getByRole('heading', { name: data.result.successMessage })).toBeVisible();

  expect(contactId).toMatch(/^\d+$/);
  console.log('Created contact id:', contactId);
});
