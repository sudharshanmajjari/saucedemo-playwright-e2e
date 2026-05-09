import { test as base, expect } from '@playwright/test';
import paths from '../data/paths.json';
import testData from '../data/test-data.json';
import { HomePage } from '../pages/homepage.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';

type Fixtures = {
  homePage: HomePage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  paths: typeof paths;
  testData: typeof testData;
};

export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use) => { await use(new HomePage(page)); },
  inventoryPage: async ({ page }, use) => { await use(new InventoryPage(page)); },
  cartPage: async ({ page }, use) => { await use(new CartPage(page)); },
  checkoutPage: async ({ page }, use) => { await use(new CheckoutPage(page)); },
  paths: async ({}, use) => { await use(paths); },
  testData: async ({}, use) => { await use(testData); },
});

export { expect };
