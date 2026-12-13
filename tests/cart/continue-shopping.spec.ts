import { test } from '../../fixtures/shop.fixture';
import { backpack } from '../../test-data/products';

test('continue shopping returns to inventory and keeps the cart', async ({ inventoryPage, cartPage }) => {
  await inventoryPage.addToCart(backpack);
  await inventoryPage.header.openCart();
  await cartPage.expectLoaded();

  await cartPage.continueShopping();
  await inventoryPage.expectLoaded();
  await inventoryPage.expectInCart(backpack);
  await inventoryPage.header.expectCartCount(1);
});
