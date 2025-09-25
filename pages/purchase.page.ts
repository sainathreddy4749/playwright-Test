import { Page, expect } from '@playwright/test';

export class PurchasePage {
  constructor(private page: Page) {}

  async login(username: string) {
    await this.page.fill('#user-name', username);
    await this.page.fill('#password', 'secret_sauce');
    await this.page.click('#login-button');
  }

  async addBackpackToCart() {
    await this.page.click('text=Sauce Labs Backpack');
    await this.page.click('button[data-test="add-to-cart-sauce-labs-backpack"]');
  }

  async selectCart() {
    await this.page.click('.shopping_cart_link');
  }

  async clickCheckout() {
    await this.page.click('button[data-test="checkout"]');
  }

  async fillCheckoutDetails(firstName: string, lastName: string, zip: string) {
    await this.page.fill('input[data-test="firstName"]', firstName);
    await this.page.fill('input[data-test="lastName"]', lastName);
    await this.page.fill('input[data-test="postalCode"]', zip);
  }

  async clickContinue() {
    await this.page.click('input[data-test="continue"]');
  }

  async clickFinish() {
    await this.page.click('button[data-test="finish"]');
  }

  async validateOrderText(expectedText: string) {
    await expect(this.page.locator('.complete-text')).toContainText(expectedText);
  }
}
