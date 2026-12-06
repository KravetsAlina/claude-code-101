import { test } from '../../fixtures/shop.fixture';

// Possible defect: saucedemo lets you start checkout with an empty cart.
// This test documents the current behaviour; flip the expectation if it gets fixed.
test('checkout with an empty cart proceeds to checkout information', async ({ inventoryPage, cartPage, checkoutInfoPage }) => {
  test.info().annotations.push({ type: 'issue', description: 'Checkout is allowed with an empty cart' });

  await inventoryPage.header.openCart();
  await cartPage.expectLoaded();
  await cartPage.expectItems([]);

  await cartPage.checkout();
  await checkoutInfoPage.expectLoaded();
});
