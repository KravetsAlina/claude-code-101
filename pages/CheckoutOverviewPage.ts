import { Locator, Page, expect } from '@playwright/test';
import { ItemList } from '../components/ItemList';
import { TAX_RATE, orderInfo } from '../test-data/checkout';
import { Product, formatPrice } from '../test-data/products';

const toCents = (amount: number) => Math.round(amount * 100);

export class CheckoutOverviewPage {
  readonly title: Locator;
  readonly itemList: ItemList;
  readonly paymentInfo: Locator;
  readonly shippingInfo: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;

  constructor(private page: Page) {
    this.title = page.getByTestId('title');
    this.itemList = new ItemList(page.getByTestId('cart-list'));
    this.paymentInfo = page.getByTestId('payment-info-value');
    this.shippingInfo = page.getByTestId('shipping-info-value');
    this.itemTotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(this.title).toHaveText('Checkout: Overview');
  }

  // Items, payment/shipping info and totals computed from the products.
  async expectOrder(products: Product[]) {
    await this.itemList.expectExactly(products);
    await expect(this.paymentInfo).toHaveText(orderInfo.payment);
    await expect(this.shippingInfo).toHaveText(orderInfo.shipping);

    const itemTotalCents = products.reduce((sum, p) => sum + toCents(p.price), 0);
    const taxCents = Math.round(itemTotalCents * TAX_RATE);
    await expect(this.itemTotal).toHaveText(`Item total: ${formatPrice(itemTotalCents / 100)}`);
    await expect(this.tax).toHaveText(`Tax: ${formatPrice(taxCents / 100)}`);
    await expect(this.total).toHaveText(`Total: ${formatPrice((itemTotalCents + taxCents) / 100)}`);
  }

  // Cross-checks the displayed numbers: Total = Item total + Tax.
  async expectTotalIsSumOfDisplayedAmounts() {
    const amountCents = async (label: Locator) => {
      const match = (await label.textContent())?.match(/\$(\d+\.\d{2})/);
      expect(match, `amount in "${await label.textContent()}"`).not.toBeNull();
      return toCents(Number(match![1]));
    };
    const [itemTotal, tax, total] = await Promise.all([amountCents(this.itemTotal), amountCents(this.tax), amountCents(this.total)]);
    expect(total).toBe(itemTotal + tax);
  }

  async finish() {
    await this.finishButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}
