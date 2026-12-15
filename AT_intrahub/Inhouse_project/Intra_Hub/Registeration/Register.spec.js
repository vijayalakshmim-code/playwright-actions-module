const { test, expect } = require('@playwright/test');
const testData = require('./Register_data.json');

test.describe('DT-001 and DT_002 Register Your Organization', () => {

  test.beforeEach(async ({ page }) => {

    await page.goto("http://106.51.127.87:3030/intraHubNew/#/");
    await expect(page).toHaveTitle('Intra-Hub');
    await page.getByText('Register Your Organization').click();
    await expect(page).toHaveURL("http://106.51.127.87:3030/intraHubNew/#/Register");

  });
  test('testData.invalidinputs[0].testName', async ({ page }) => {
    await page.getByLabel('Organization Name').fill(testData.invalidinputs[0].organizationname);
    await expect(page.getByText(testData.invalidinputs[0].errormessage)).toBeVisible();
  });

});