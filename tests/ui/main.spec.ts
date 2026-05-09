import { test, expect } from '../../fixtures/base-test';

test('SauceDemo E2E Flow', async ({ page, homePage, inventoryPage, cartPage, checkoutPage, paths, testData }) => {
  await test.step('Login', async () => {
    await page.goto(`${paths.baseUrl}${paths.loginPath}`);
    await homePage.login(testData.username, testData.password);
    expect(await homePage.getTitle()).toBe(testData.expectedTitle);
  });

  await test.step('Add products to cart', async () => {
    await inventoryPage.addFirstProduct();
    await inventoryPage.filterHighToLow();
    await inventoryPage.addFirstFilteredProduct();
    await inventoryPage.goToCart();
    expect(await cartPage.getCartItemsCount()).toBe(2);
  });

  await test.step('Checkout validations', async () => {
    await cartPage.checkout();
    await checkoutPage.continueWithoutData();
    expect(await checkoutPage.getErrorMessage()).toContain('Error');
    await checkoutPage.fillDetails(testData.firstName, testData.lastName, testData.postalCode);
    await checkoutPage.continue();

    const itemPrices = await cartPage.getItemPrices();
    const subtotal = await checkoutPage.getSubtotal();
    expect(subtotal).toBeCloseTo(itemPrices.reduce((a, b) => a + b, 0), 2);

    const tax = await checkoutPage.getTax();
    const total = await checkoutPage.getTotal();
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  await test.step('Finish and logout', async () => {
    await checkoutPage.finish();
    expect(await checkoutPage.getSuccessMessage()).toContain('Thank you for your order!');
    await checkoutPage.logout();
  });
});
