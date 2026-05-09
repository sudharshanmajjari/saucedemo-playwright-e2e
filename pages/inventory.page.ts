import { Page } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  async addFirstProduct() {
    await this.page.click('.inventory_item:first-child button');
  }

  async filterHighToLow() {
    await this.page.selectOption('.product_sort_container', 'hilo');
  }

  async addFirstFilteredProduct() {
    await this.page.click('.inventory_item:first-child button');
  }

  async goToCart() {
    await this.page.click('.shopping_cart_link');
  }
}
