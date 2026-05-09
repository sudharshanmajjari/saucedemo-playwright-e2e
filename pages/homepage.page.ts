import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async login(username: string, password: string) {
    await this.page.fill('#user-name', username);
    await this.page.fill('#password', password);
    await this.page.click('#login-button');
  }

  async getTitle() {
    return this.page.textContent('.title');
  }
}
