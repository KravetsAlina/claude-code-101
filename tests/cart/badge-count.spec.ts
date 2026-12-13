import { test } from '../../fixtures/shop.fixture';
import { backpack, bikeLight, boltTShirt } from '../../test-data/products';

test('cart badge count updates when adding multiple items', async ({ inventoryPage, cartPage }) => {
  const products = [backpack, bikeLight, boltTShirt];
  for (const [index, product] of products.entries()) {
    await inventoryPage.addToCart(product);
    await inventoryPage.expectInCart(product);
    await inventoryPage.header.expectCartCount(index + 1);
  }

  await inventoryPage.header.openCart();
  await cartPage.expectLoaded();
  await cartPage.expectItems(products);
  await cartPage.header.expectCartCount(products.length);
});
