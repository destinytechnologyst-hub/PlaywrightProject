import { expect, type Locator, type Page } from '@playwright/test';
import type { DataTable } from '@cucumber/cucumber';

export class ProductPage {
  private readonly logo: Locator;
  private readonly addToCart: Locator;
  private readonly removeButton: Locator;
  private readonly productInCart: Locator;
  private readonly product: Locator;
  private readonly hamBurgerButton: Locator;
  private readonly logoutLink: Locator;
  private readonly cartIcon: Locator;
  private readonly sortDropdown: Locator;

  constructor(page: Page) {
    this.logo = page.locator('.app_logo');
    this.addToCart = page.locator('.btn_primary');
    this.removeButton = page.locator('.btn_secondary');
    this.productInCart = page.locator('.shopping_cart_badge');
    this.product = page.locator('.inventory_item');
    this.hamBurgerButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.sortDropdown = page.locator('.product_sort_container');
  }

  async clickOnSortDropdown(): Promise<void> {
    await this.sortDropdown.click();
  }

  async verifySortOptions(dataTable: DataTable): Promise<void> {
    const expectedOptions = dataTable.raw().slice(1).map((row) => row[0].trim());
    const actualOptions = await this.sortDropdown.locator('option').allTextContents();

    for (const option of expectedOptions) {
      expect(actualOptions).toContain(option);
    }
  }

  async clickOnAddToCartButton(): Promise<void> {
    await this.addToCart.nth(0).click();
  }

  async clickOnRemoveButton(): Promise<void> {
    await this.removeButton.nth(0).click();
  }

  async getCartCount(): Promise<string | null> {
    const cartCount = await this.productInCart.textContent();
    console.log(`products added in cart = ${cartCount}`);
    return cartCount;
  }

  async getProductPrice(productName: string): Promise<string | null> {
    const productLocator = this.product.filter({ hasText: productName });
    return productLocator.locator('.inventory_item_price').textContent();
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

  async clickOnCartIcon(): Promise<void> {
    await this.cartIcon.click();
  }

  async getFirstProductName(page: Page): Promise<string> {
    return (await page.locator('.inventory_item_name').first().innerText()).trim();
  }
}