import { Locator, Page, expect } from '@playwright/test';
import { Header } from '../components/Header';
import { ItemList } from '../components/ItemList';
import { Product } from '../test-data/products';

export class CartPage {
  readonly header: Header;
  readonly itemList: ItemList;
  readonly title: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(private page: Page) {
    this.header = new Header(page);
    this.itemList = new ItemList(page.getByTestId('cart-list'));
    this.title = page.getByTestId('title');
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async goto() {
    await this.page.goto('/cart.html');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/cart\.html$/);
    await expect(this.title).toHaveText('Your Cart');
    await expect(this.continueShoppingButton).toBeVisible();
    await expect(this.checkoutButton).toBeVisible();
  }

  async expectItems(products: Product[]) {
    await this.itemList.expectExactly(products);
  }

  async remove(product: Product) {
    await this.itemList.removeButton(product).click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
