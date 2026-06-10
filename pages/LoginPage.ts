import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly errorCloseButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
    this.errorCloseButton = page.locator('.error-button');
  }

  async navigate(): Promise<void> {
    await this.page.goto('/');
    console.log('[LoginPage] navigate -> navigated to root (/)');
  }

  async enterUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
    console.log(`[LoginPage] enterUsername -> filled username: ${username}`);
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
    console.log('[LoginPage] enterPassword -> filled password: [HIDDEN]');
  }

  async clickLogin(): Promise<void> {
    await this.loginButton.click();
    console.log('[LoginPage] clickLogin -> clicked login button');
  }

  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
    console.log(`[LoginPage] login -> attempted login for user: ${username}`);
  }

  async clearCredentials(): Promise<void> {
    await this.usernameInput.clear();
    await this.passwordInput.clear();
    console.log('[LoginPage] clearCredentials -> cleared username and password fields');
  }

  async getErrorMessage(): Promise<string> {
    const msg = (await this.errorMessage.textContent()) ?? '';
    console.log(`[LoginPage] getErrorMessage -> ${msg}`);
    return msg;
  }

  async closeErrorMessage(): Promise<void> {
    await this.errorCloseButton.click();
    console.log('[LoginPage] closeErrorMessage -> closed error message');
  }
}