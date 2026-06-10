import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/loginpage';
import { InventoryPage } from '../../pages/InventoryPage';
test.describe('Login Functionality', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    await loginPage.navigate();
    console.log('[login.spec] beforeEach -> navigated to login page');
  });

  test('Valid login with standard_user - should land on inventory page', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    console.log('[login.spec] Valid login -> attempted login for standard_user');

    await expect(page.locator('.title')).toHaveText('Products');
    await expect(page).toHaveURL(/inventory\.html/);
    console.log('[login.spec] Valid login -> landed on inventory page');
  });

  test('Locked out user - should display error message', async () => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    console.log('[login.spec] Locked out user -> attempted login for locked_out_user');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Sorry, this user has been locked out.'
    );
    console.log('[login.spec] Locked out user -> error message displayed');
  });

  test('Empty username and empty password - should display validation message', async () => {
    await loginPage.clickLogin();
    console.log('[login.spec] Empty credentials -> clicked login with empty fields');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Username is required'
    );
    console.log('[login.spec] Empty credentials -> validation message visible');
  });

  test('Invalid password - should display error message', async () => {
    await loginPage.login('standard_user', 'invalid_password');
    console.log('[login.spec] Invalid password -> attempted login for standard_user with invalid password');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match'
    );
    console.log('[login.spec] Invalid password -> error message visible');
  });

  test('Logout - should redirect user to login page', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    console.log('[login.spec] Logout test -> logged in as standard_user');

    await inventoryPage.openMenu();
    console.log('[login.spec] Logout test -> opened menu');
    await inventoryPage.logout();
    console.log('[login.spec] Logout test -> clicked logout');

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    console.log('[login.spec] Logout test -> verified redirect to login page');
  });
});