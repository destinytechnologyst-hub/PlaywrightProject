import { setWorldConstructor } from '@cucumber/cucumber';
import type { Browser, BrowserContext, Page } from '@playwright/test';
import { PageManager } from '../Pages/PageManager.js';

export class CustomWorld {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  pages!: PageManager;
  addedProductName = '';

  initializePages(): void {
    this.pages = new PageManager(this.page);
  }
}

setWorldConstructor(CustomWorld);