import { test } from '../../fixtures/shop.fixture';
import { customer } from '../../test-data/checkout';
import { backpack, boltTShirt } from '../../test-data/products';

test('overview totals equal item total plus tax for multiple items', async ({ inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage }) => {
  const products = [backpack, boltTShirt];
  for (const product of products) await inventoryPage.addToCart(product);
  await inventoryPage.header.openCart();
  await cartPage.checkout();
  await checkoutInfoPage.submit(customer);

  await checkoutOverviewPage.expectLoaded();
  await checkoutOverviewPage.expectOrder(products);
  await checkoutOverviewPage.expectTotalIsSumOfDisplayedAmounts();
});
