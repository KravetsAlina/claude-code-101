import { test } from '../../fixtures/shop.fixture';
import { checkoutErrors } from '../../test-data/checkout';
import { backpack } from '../../test-data/products';

test('all fields empty shows the first-name error, which can be dismissed', async ({ inventoryPage, cartPage, checkoutInfoPage }) => {
  await inventoryPage.addToCart(backpack);
  await inventoryPage.header.openCart();
  await cartPage.checkout();
  await checkoutInfoPage.expectLoaded();

  await checkoutInfoPage.continue();
  await checkoutInfoPage.expectError(checkoutErrors.firstNameRequired);

  await checkoutInfoPage.dismissError();
  await checkoutInfoPage.expectNoError();
  await checkoutInfoPage.expectLoaded();
});
