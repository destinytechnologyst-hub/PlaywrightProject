import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { CustomWorld } from '../support/world.js';

When('Click on add to cart button', async function (this: CustomWorld): Promise<void> {
  await this.pages.productPage.clickOnAddToCartButton();
});

When('Click on Remove button to remove product from cart', async function (this: CustomWorld): Promise<void> {
  await this.pages.productPage.clickOnRemoveButton();
});

Then('Verify no of products {string} added in the cart', async function (
  this: CustomWorld,
  productsInCart: string
): Promise<void> {
  const cartCount = await this.pages.productPage.getCartCount();
  expect(cartCount).toEqual(productsInCart);
});

Then('Verify price {string} of the product {string}', async function (
  this: CustomWorld,
  productPrice: string,
  productName: string
): Promise<void> {
  const actualProductPrice = await this.pages.productPage.getProductPrice(productName);
  expect(actualProductPrice).toContain(productPrice);
});

Then('Verify {string} text present in swaglab logo', async function (
  this: CustomWorld,
  logoText: string
): Promise<void> {
  await this.pages.productPage.verifyTextInsideSwagLabLogo(logoText);
});

When('Click on Hamburger button on product page', async function (this: CustomWorld): Promise<void> {
  await this.pages.productPage.clickOnhamburgerButton();
});

When('Click on logout link on product page', async function (this: CustomWorld): Promise<void> {
  await this.pages.productPage.clickOnLogoutLink();
});

When('Click on cart icon', async function (this: CustomWorld): Promise<void> {
  await this.pages.productPage.clickOnCartIcon();
});

Then('Verify No of products on my cart page is {string}', async function (
  this: CustomWorld,
  noOfProducts: string
): Promise<void> {
  const actualProducts = await this.pages.myCartPage.getNoOfProductsOnMyCartPage();
  expect(String(actualProducts)).toEqual(noOfProducts);
});

When('Click on remove button on my cart page', async function (this: CustomWorld): Promise<void> {
  await this.pages.myCartPage.clickOnRemoveButton();
});

When('I save the added product name from the product page', async function (this: CustomWorld): Promise<void> {
  this.addedProductName = await this.pages.productPage.getFirstProductName(this.page);
});

Then('Verify added product name is the same on the product and cart pages', async function (
  this: CustomWorld
): Promise<void> {
  await this.pages.myCartPage.verifyProductNameInCart(this.addedProductName);
});