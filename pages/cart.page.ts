import { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async getCartItemsCount() {
    return await this.page.locator('.cart_item').count();
  }

  async getItemPrices() {
    const prices = await this.page.locator('.inventory_item_price').allInnerTexts();
    return prices.map(p => parseFloat(p.replace('$', '').trim()));
  }

  async checkout() {
    await this.page.click('#checkout');
  }
}
