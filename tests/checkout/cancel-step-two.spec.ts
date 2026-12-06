import { test } from '../../fixtures/shop.fixture';
import { customer } from '../../test-data/checkout';
import { backpack } from '../../test-data/products';

test('cancel from overview returns to inventory and keeps the cart', async ({ inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage }) => {
  await inventoryPage.addToCart(backpack);
  await inventoryPage.header.openCart();
  await cartPage.checkout();
  await checkoutInfoPage.submit(customer);
  await checkoutOverviewPage.expectLoaded();

  await checkoutOverviewPage.cancel();
  await inventoryPage.expectLoaded();
  await inventoryPage.expectInCart(backpack);
  await inventoryPage.header.expectCartCount(1);
});
