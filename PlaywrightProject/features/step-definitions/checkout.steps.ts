import { When, Then } from '@cucumber/cucumber';
import type { CustomWorld } from '../support/world.js';

When('Click on checkout Button', async function (this: CustomWorld): Promise<void> {
  await this.pages.myCartPage.clickOnCheckoutButton();
});

Then('Verify {string} text present in swaglab logo on my car page', async function (
  this: CustomWorld,
  logoText: string
): Promise<void> {
  await this.pages.productPage.verifyTextInsideSwagLabLogo(logoText);
});

When('Click on Hamburger button on my cart page', async function (this: CustomWorld): Promise<void> {
  await this.pages.productPage.clickOnhamburgerButton();
});

When('Click on logout link on my cart page', async function (this: CustomWorld): Promise<void> {
  await this.pages.productPage.clickOnLogoutLink();
});

When('Enter first name on checkout page', async function (this: CustomWorld): Promise<void> {
  await this.pages.checkoutPage.enterFirstName('John');
});

When('Enter last name on checkout page', async function (this: CustomWorld): Promise<void> {
  await this.pages.checkoutPage.enterLastName('Smith');
});

When('Enter Zip code on checkout page', async function (this: CustomWorld): Promise<void> {
  await this.pages.checkoutPage.enterZipCode('411044');
});

When('Click on Continue button', async function (this: CustomWorld): Promise<void> {
  await this.pages.checkoutPage.clickOnContinueButton();
});

When('Click on finish button on overview page', async function (this: CustomWorld): Promise<void> {
  await this.pages.overviewPage.clickOnFinishButton();
});