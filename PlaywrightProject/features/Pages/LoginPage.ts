import { expect, type Locator, type Page } from '@playwright/test';

export class LoginPage {
  private readonly userName: Locator;
  private readonly password: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessageLocator: Locator;

  constructor(page: Page) {
    this.userName = page.locator('#user-name');
    this.password = page.locator("[name='password']");
    this.loginButton = page.locator('#login-button');
    this.errorMessageLocator = page.locator('h3');
  }

  async loginMethod(username: string, password: string): Promise<void> {
    await this.userName.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async enterUserNameAndPass(username: string, password: string): Promise<void> {
    await this.userName.fill(username);
    await this.password.fill(password);
  }

  async clickOnLoginButton(): Promise<void> {
    await this.loginButton.click();
  }

  async getLoginErrorMessage(): Promise<string | null> {
    return this.errorMessageLocator.textContent();
  }

  async verifyUserLoggedOut(): Promise<void> {
    await expect(this.loginButton).toBeVisible();
  }
}