import { test as base } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { CheckoutInfoPage } from '../pages/CheckoutInfoPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { standardUser } from '../test-data/users';

type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutInfoPage: CheckoutInfoPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
};

// Cart state lives in the browser context's localStorage, and every test gets a
// fresh context, so each test starts with an empty cart and leaves nothing behind.
export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  // Precondition: logged in as standard_user, on the inventory page, cart empty.
  inventoryPage: async ({ page, loginPage }, use) => {
    await loginPage.goto();
    await loginPage.login(standardUser);
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.expectLoaded();
    await inventoryPage.header.expectCartCount(0);
    await use(inventoryPage);
  },

  // The pages below depend on inventoryPage so the user is always logged in.
  cartPage: async ({ page, inventoryPage }, use) => {
    await use(new CartPage(page));
  },

  checkoutInfoPage: async ({ page, inventoryPage }, use) => {
    await use(new CheckoutInfoPage(page));
  },

  checkoutOverviewPage: async ({ page, inventoryPage }, use) => {
    await use(new CheckoutOverviewPage(page));
  },

  checkoutCompletePage: async ({ page, inventoryPage }, use) => {
    await use(new CheckoutCompletePage(page));
  },
});

export { expect } from '@playwright/test';
