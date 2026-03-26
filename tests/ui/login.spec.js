const { test, expect } = require('@playwright/test');
const { Loginpage } = require('../../pages/sauceLogin.page') 

test('User can login successfully', async ({ page }) => {
  const loginPage = new Loginpage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  CONSOLE.LOG("TRIAL DATA")
  await expect(page).toHaveURL(/inventory/);
});