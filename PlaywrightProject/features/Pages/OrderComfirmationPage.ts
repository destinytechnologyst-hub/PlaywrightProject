import { expect, type Locator, type Page } from '@playwright/test';

export class OrderComfirmationPage {
  private readonly logo: Locator;
  private readonly hamBurgerButton: Locator;
  private readonly logoutLink: Locator;
  private readonly orderConfirmMessage: Locator;

  constructor(page: Page) {
    this.logo = page.locator('.app_logo');
    this.hamBurgerButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.orderConfirmMessage = page.locator('.complete-header');
  }

  async verifyTextInsideSwagLabLogo(logoText: string): Promise<void> {
    const actualText = await this.logo.textContent();
    expect(actualText).toEqual(logoText);
  }

  async verifyOrderConfirmationMessgae(): Promise<void> {
    const message = await this.orderConfirmMessage.textContent();
    expect(message).toEqual('Thank you for your order!');
  }
}