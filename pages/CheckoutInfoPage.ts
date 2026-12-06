import { Locator, Page, expect } from '@playwright/test';
import { CustomerInfo } from '../test-data/checkout';

export class CheckoutInfoPage {
  readonly title: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly error: Locator;
  readonly dismissErrorButton: Locator;

  constructor(private page: Page) {
    this.title = page.getByTestId('title');
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.postalCode = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.error = page.getByTestId('error');
    this.dismissErrorButton = page.getByRole('button', { name: 'Dismiss error' });
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(this.title).toHaveText('Checkout: Your Information');
  }

  // Fills only the fields provided, so tests can leave fields blank.
  async fill(info: Partial<CustomerInfo>) {
    if (info.firstName !== undefined) await this.firstName.fill(info.firstName);
    if (info.lastName !== undefined) await this.lastName.fill(info.lastName);
    if (info.postalCode !== undefined) await this.postalCode.fill(info.postalCode);
  }

  async continue() {
    await this.continueButton.click();
  }

  async submit(info: CustomerInfo) {
    await this.fill(info);
    await this.continue();
  }

  async cancel() {
    await this.cancelButton.click();
  }

  async expectError(message: string) {
    await this.expectLoaded();
    await expect(this.error).toHaveText(message);
  }

  async dismissError() {
    await this.dismissErrorButton.click();
  }

  async expectNoError() {
    await expect(this.error).toBeHidden();
  }
}
