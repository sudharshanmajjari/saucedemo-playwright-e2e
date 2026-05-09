import { Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async continueWithoutData() {
    await this.page.click('#continue');
  }

  async getErrorMessage() {
    return this.page.textContent('h3[data-test="error"]');
  }

  async fillDetails(firstName: string, lastName: string, postalCode: string) {
    await this.page.fill('#first-name', firstName);
    await this.page.fill('#last-name', lastName);
    await this.page.fill('#postal-code', postalCode);
  }

  async continue() {
    await this.page.click('#continue');
  }

  async getSubtotal() {
    const subtotalText = await this.page.locator('.summary_subtotal_label').innerText();
    return parseFloat(subtotalText.replace('Item total: $', '').trim());
  }

  async getTax() {
    const taxText = await this.page.locator('.summary_tax_label').innerText();
    return parseFloat(taxText.replace('Tax: $', '').trim());
  }

  async getTotal() {
    const totalText = await this.page.locator('.summary_total_label').innerText();
    return parseFloat(totalText.replace('Total: $', '').trim());
  }

  async finish() {
    await this.page.click('#finish');
  }

  async getSuccessMessage() {
    return this.page.textContent('.complete-header');
  }

  async logout() {
    await this.page.click('#react-burger-menu-btn');
    await this.page.click('#logout_sidebar_link');
  }
}
