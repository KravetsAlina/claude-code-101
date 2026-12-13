import { Locator, Page, expect } from '@playwright/test';

export class Header {
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  async openCart() {
    await this.cartLink.click();
  }

  async expectCartCount(count: number) {
    if (count === 0) {
      await expect(this.cartBadge).toBeHidden();
      await expect(this.cartLink).toHaveAccessibleName('Cart, empty');
    } else {
      await expect(this.cartBadge).toHaveText(String(count));
      await expect(this.cartLink).toHaveAccessibleName(`Cart, ${count} items`);
    }
  }
}
