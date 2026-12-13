import { Locator, expect } from '@playwright/test';
import { Product, formatPrice } from '../test-data/products';

// Product rows: shared by inventory, cart and checkout overview.
export class ItemList {
  readonly items: Locator;

  constructor(private root: Locator) {
    this.items = root.getByTestId('inventory-item');
  }

  item(product: Product): Locator {
    return this.items.filter({ has: this.root.page().getByText(product.name, { exact: true }) });
  }

  addButton(product: Product): Locator {
    return this.item(product).getByRole('button', { name: 'Add to cart' });
  }

  removeButton(product: Product): Locator {
    return this.item(product).getByRole('button', { name: 'Remove' });
  }

  // Cart / overview rows: exactly these products, in order, quantity 1 each.
  async expectExactly(products: Product[]) {
    await expect(this.items).toHaveCount(products.length);
    await expect(this.items.getByTestId('inventory-item-name')).toHaveText(products.map((p) => p.name));
    await expect(this.items.getByTestId('inventory-item-price')).toHaveText(products.map((p) => formatPrice(p.price)));
    await expect(this.items.getByTestId('item-quantity')).toHaveText(products.map(() => '1'));
  }
}
