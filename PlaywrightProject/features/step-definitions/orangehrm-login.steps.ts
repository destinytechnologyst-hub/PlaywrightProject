import { Given, When, Then } from '@cucumber/cucumber';
import type { CustomWorld } from '../support/world.js';

Given('I open the OrangeHRM login page', async function (this: CustomWorld): Promise<void> {
  await this.pages.orangeHRMLoginPage.openLoginPage();
});

When('I enter the OrangeHRM username {string} and password {string}', async function (
  this: CustomWorld,
  username: string,
  password: string
): Promise<void> {
  await this.pages.orangeHRMLoginPage.enterCredentials(username, password);
});

When('I submit the OrangeHRM login form', async function (this: CustomWorld): Promise<void> {
  await this.pages.orangeHRMLoginPage.submitLogin();
});

Then('I should be redirected to the OrangeHRM dashboard', async function (this: CustomWorld): Promise<void> {
  await this.pages.orangeHRMLoginPage.verifyDashboard();
});