import { test } from '../../fixtures/shop.fixture';
import { backpack, bikeLight } from '../../test-data/products';

test('remove item from inventory page and from cart', async ({ inventoryPage, cartPage }) => {
  await inventoryPage.addToCart(backpack);
  await inventoryPage.addToCart(bikeLight);
  await inventoryPage.header.expectCartCount(2);

  await inventoryPage.removeFromCart(bikeLight);
  await inventoryPage.expectNotInCart(bikeLight);
  await inventoryPage.expectInCart(backpack);
  await inventoryPage.header.expectCartCount(1);

  await inventoryPage.header.openCart();
  await cartPage.expectLoaded();
  await cartPage.expectItems([backpack]);
  await cartPage.remove(backpack);
  await cartPage.expectItems([]);
  await cartPage.header.expectCartCount(0);
});
