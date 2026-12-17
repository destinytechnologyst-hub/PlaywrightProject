import { When, Then } from '@cucumber/cucumber';
import type { CustomWorld } from '../support/world.js';

When('Click on sort dropdown list', async function (this: CustomWorld): Promise<void> {
  await this.pages.productPage.clickOnSortDropdown();
});

Then('Verify below options are presnet in sort drop down list:', async function (
  this: CustomWorld,
  dataTable
): Promise<void> {
  await this.pages.productPage.verifySortOptions(dataTable);
});