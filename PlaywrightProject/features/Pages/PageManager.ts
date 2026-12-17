import type { Page } from '@playwright/test';
import { LoginPage } from './LoginPage.js';
import { ProductPage } from './ProductPage.js';
import { MyCartPage } from './MyCartPage.js';
import { CheckoutPage } from './CheckoutPage.js';
import { OverviewPage } from './OverviewPage.js';
import { OrderComfirmationPage } from './OrderComfirmationPage.js';
import { OrangeHRMLoginPage } from './OrangeHRMLoginPage.js';

export class PageManager {
  private _loginPage?: LoginPage;
  private _productPage?: ProductPage;
  private _mycartPage?: MyCartPage;
  private _checkoutPage?: CheckoutPage;
  private _overviewPage?: OverviewPage;
  private _orderConfirmPage?: OrderComfirmationPage;
  private _orangeHRMLoginPage?: OrangeHRMLoginPage;

  constructor(private readonly page: Page) {}

  get loginPage(): LoginPage {
    return (this._loginPage ??= new LoginPage(this.page));
  }

  get productPage(): ProductPage {
    return (this._productPage ??= new ProductPage(this.page));
  }

  get myCartPage(): MyCartPage {
    return (this._mycartPage ??= new MyCartPage(this.page));
  }

  get checkoutPage(): CheckoutPage {
    return (this._checkoutPage ??= new CheckoutPage(this.page));
  }

  get overviewPage(): OverviewPage {
    return (this._overviewPage ??= new OverviewPage(this.page));
  }

  get orderConfirmPage(): OrderComfirmationPage {
    return (this._orderConfirmPage ??= new OrderComfirmationPage(this.page));
  }

  get orangeHRMLoginPage(): OrangeHRMLoginPage {
    return (this._orangeHRMLoginPage ??= new OrangeHRMLoginPage(this.page));
  }
}