import { Locator, Page, expect } from '@playwright/test';
import { Header } from '../components/Header';
import { ItemList } from '../components/ItemList';
import { Product } from '../test-data/products';

export class InventoryPage {
  readonly header: Header;
  readonly itemList: ItemList;
  readonly title: Locator;

  constructor(private page: Page) {
    this.header = new Header(page);
    this.itemList = new ItemList(page.getByTestId('inventory-list'));
    this.title = page.getByTestId('title');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await expect(this.title).toHaveText('Products');
  }

  async addToCart(product: Product) {
    await this.itemList.addButton(product).click();
  }

  async removeFromCart(product: Product) {
    await this.itemList.removeButton(product).click();
  }

  async expectInCart(product: Product) {
    await expect(this.itemList.removeButton(product)).toBeVisible();
    await expect(this.itemList.addButton(product)).toBeHidden();
  }

  async expectNotInCart(product: Product) {
    await expect(this.itemList.addButton(product)).toBeVisible();
    await expect(this.itemList.removeButton(product)).toBeHidden();
  }

  // No product on the page shows "Remove".
  async expectNothingInCart() {
    await expect(this.itemList.items.first()).toBeVisible();
    await expect(this.itemList.items.getByRole('button', { name: 'Remove' })).toHaveCount(0);
  }
}
