import { test } from '../../fixtures/shop.fixture';
import { checkoutErrors, customer } from '../../test-data/checkout';
import { backpack } from '../../test-data/products';

test('missing postal code shows an error', async ({ inventoryPage, cartPage, checkoutInfoPage }) => {
  await inventoryPage.addToCart(backpack);
  await inventoryPage.header.openCart();
  await cartPage.checkout();
  await checkoutInfoPage.expectLoaded();

  await checkoutInfoPage.fill({ firstName: customer.firstName, lastName: customer.lastName });
  await checkoutInfoPage.continue();
  await checkoutInfoPage.expectError(checkoutErrors.postalCodeRequired);
});
