import { When } from '@cucumber/cucumber';
import type { CustomWorld } from '../support/world.js';

When('Verify order got placed successfully', async function (this: CustomWorld): Promise<void> {
  await this.pages.orderConfirmPage.verifyOrderConfirmationMessgae();
});