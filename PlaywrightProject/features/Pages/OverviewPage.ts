import { expect, type Locator, type Page } from '@playwright/test';

export class OverviewPage {
  private readonly logo: Locator;
  private readonly hamBurgerButton: Locator;
  private readonly logoutLink: Locator;
  private readonly finishButton: Locator;

  constructor(page: Page) {
    this.logo = page.locator('.app_logo');
    this.hamBurgerButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.finishButton = page.locator('#finish');
  }

  async verifyTextInsideSwagLabLogo(logoText: string): Promise<void> {
    const actualText = await this.logo.textContent();
    expect(actualText).toEqual(logoText);
  }

  async clickOnFinishButton(): Promise<void> {
    await this.finishButton.click();
  }
}