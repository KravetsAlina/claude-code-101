import { test } from '../../fixtures/shop.fixture';
import { customer } from '../../test-data/checkout';
import { backpack } from '../../test-data/products';

test('single item checkout end to end', async ({ inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage, checkoutCompletePage }) => {
  await inventoryPage.addToCart(backpack);
  await inventoryPage.header.openCart();
  await cartPage.expectItems([backpack]);
  await cartPage.checkout();
  await checkoutInfoPage.expectLoaded();
  await checkoutInfoPage.submit(customer);

  await checkoutOverviewPage.expectLoaded();
  await checkoutOverviewPage.expectOrder([backpack]);

  await checkoutOverviewPage.finish();
  await checkoutCompletePage.expectOrderComplete();
  await inventoryPage.header.expectCartCount(0);

  await checkoutCompletePage.backHome();
  await inventoryPage.expectLoaded();
  await inventoryPage.expectNothingInCart();
  await inventoryPage.header.expectCartCount(0);
});
