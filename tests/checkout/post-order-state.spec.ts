import { test } from '../../fixtures/shop.fixture';
import { customer } from '../../test-data/checkout';
import { backpack } from '../../test-data/products';

test('completed order clears the cart', async ({ inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage, checkoutCompletePage }) => {
  await inventoryPage.addToCart(backpack);
  await inventoryPage.header.openCart();
  await cartPage.checkout();
  await checkoutInfoPage.submit(customer);
  await checkoutOverviewPage.finish();
  await checkoutCompletePage.expectOrderComplete();

  await cartPage.goto();
  await cartPage.expectLoaded();
  await cartPage.expectItems([]);
  await cartPage.header.expectCartCount(0);
});
