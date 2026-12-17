import { expect, type Locator, type Page } from '@playwright/test';

export class MyCartPage {
  private readonly logo: Locator;
  private readonly hamBurgerButton: Locator;
  private readonly logoutLink: Locator;
  private readonly product: Locator;
  private readonly checkoutButton: Locator;
  private readonly removeButton: Locator;

  constructor(private readonly page: Page) {
    this.logo = page.locator('.app_logo');
    this.hamBurgerButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.product = page.locator('.cart_item');
    this.checkoutButton = page.locator("[name='checkout']");
    this.removeButton = page.locator('.item_pricebar>button');
  }

  async clickOnRemoveButton(): Promise<void> {
    await this.removeButton.nth(0).click();
  }

  async verifyTextInsideSwagLabLogo(logoText: string): Promise<void> {
    const actualText = await this.logo.textContent();
    expect(actualText).toEqual(logoText);
  }

  async clickOnhamburgerButton(): Promise<void> {
    await this.hamBurgerButton.click();
  }

  async clickOnLogoutLink(): Promise<void> {
    await this.logoutLink.click();
  }

  async clickOnCheckoutButton(): Promise<void> {
    await this.checkoutButton.click();
  }

  async getNoOfProductsOnMyCartPage(): Promise<number> {
    return this.product.count();
  }

  async verifyProductNameInCart(expectedName: string): Promise<void> {
    const cartProductName = (
      await this.page.locator('.cart_item .inventory_item_name').first().innerText()
    ).trim();
    expect(cartProductName).toBe(expectedName);
  }
}