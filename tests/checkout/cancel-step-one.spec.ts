import { test } from '../../fixtures/shop.fixture';
import { customer } from '../../test-data/checkout';
import { backpack } from '../../test-data/products';

test('cancel from checkout information returns to the cart', async ({ inventoryPage, cartPage, checkoutInfoPage }) => {
  await inventoryPage.addToCart(backpack);
  await inventoryPage.header.openCart();
  await cartPage.checkout();
  await checkoutInfoPage.expectLoaded();

  await checkoutInfoPage.fill({ firstName: customer.firstName });
  await checkoutInfoPage.cancel();
  await cartPage.expectLoaded();
  await cartPage.expectItems([backpack]);
  await cartPage.header.expectCartCount(1);
});
