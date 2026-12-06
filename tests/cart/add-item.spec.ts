import { test } from '../../fixtures/shop.fixture';
import { backpack } from '../../test-data/products';

test('add single item and verify cart contents and badge', async ({ inventoryPage, cartPage }) => {
  await inventoryPage.addToCart(backpack);
  await inventoryPage.expectInCart(backpack);
  await inventoryPage.header.expectCartCount(1);

  await inventoryPage.header.openCart();
  await cartPage.expectLoaded();
  await cartPage.expectItems([backpack]);
  await cartPage.header.expectCartCount(1);
});
