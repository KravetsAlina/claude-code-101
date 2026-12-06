import { Locator, Page, expect } from '@playwright/test';
import { orderComplete } from '../test-data/checkout';

export class CheckoutCompletePage {
  readonly title: Locator;
  readonly heading: Locator;
  readonly message: Locator;
  readonly ponyExpressImage: Locator;
  readonly backHomeButton: Locator;

  constructor(private page: Page) {
    this.title = page.getByTestId('title');
    this.heading = page.getByRole('heading', { name: orderComplete.heading });
    this.message = page.getByText(orderComplete.message);
    this.ponyExpressImage = page.getByRole('img', { name: 'Pony Express' });
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
  }

  async expectOrderComplete() {
    await expect(this.page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(this.title).toHaveText('Checkout: Complete!');
    await expect(this.heading).toBeVisible();
    await expect(this.message).toBeVisible();
    await expect(this.ponyExpressImage).toBeVisible();
    await expect(this.backHomeButton).toBeVisible();
  }

  async backHome() {
    await this.backHomeButton.click();
  }
}
