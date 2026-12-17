import { expect, type Locator, type Page } from '@playwright/test';

export class CheckoutPage {
  private readonly logo: Locator;
  private readonly hamBurgerButton: Locator;
  private readonly logoutLink: Locator;
  private readonly firstNameText: Locator;
  private readonly lastNameText: Locator;
  private readonly zipCodeText: Locator;
  private readonly continueButton: Locator;

  constructor(page: Page) {
    this.logo = page.locator('.app_logo');
    this.hamBurgerButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.firstNameText = page.locator('#first-name');
    this.lastNameText = page.locator('#last-name');
    this.zipCodeText = page.locator('#postal-code');
    this.continueButton = page.locator('#continue');
  }

  async verifyTextInsideSwagLabLogo(logoText: string): Promise<void> {
    const actualText = await this.logo.textContent();
    expect(actualText).toEqual(logoText);
  }

  async enterFirstName(firstName: string): Promise<void> {
    await this.firstNameText.fill(firstName);
  }

  async enterLastName(lastName: string): Promise<void> {
    await this.lastNameText.fill(lastName);
  }

  async enterZipCode(zipCode: string): Promise<void> {
    await this.zipCodeText.fill(zipCode);
  }

  async clickOnContinueButton(): Promise<void> {
    await this.continueButton.click();
  }
}