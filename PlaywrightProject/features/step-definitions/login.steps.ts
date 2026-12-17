import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { readExcelData } from '../Util/excelDataReader.js';
import type { CustomWorld } from '../support/world.js';

Given('I open the login page', async function (this: CustomWorld): Promise<void> {
  const { baseUrl } = await readExcelData('Credentials', 'validLogin');
  await this.page.goto(baseUrl);
});

When('I enter valid credentials', async function (this: CustomWorld): Promise<void> {
  const { username, password } = await readExcelData('Credentials', 'validLogin');
  await this.pages.loginPage.enterUserNameAndPass(username, password);
});

When('I enter valid {string} and {string}', async function (
  this: CustomWorld,
  username: string,
  password: string
): Promise<void> {
  await this.pages.loginPage.enterUserNameAndPass(username, password);
});

When('I click the login button', async function (this: CustomWorld): Promise<void> {
  await this.pages.loginPage.clickOnLoginButton();
});

Then('I should see the dashboard', async function (this: CustomWorld): Promise<void> {
  expect(await this.page.url()).toContain('inventory');
});

Then('Verify error message {string} displayed on login page', async function (
  this: CustomWorld,
  errorMessage: string
): Promise<void> {
  const actualErrorMessage = await this.pages.loginPage.getLoginErrorMessage();
  expect(actualErrorMessage).toContain(errorMessage);
});

Then('Verify user logged out', async function (this: CustomWorld): Promise<void> {
  await this.pages.loginPage.verifyUserLoggedOut();
});