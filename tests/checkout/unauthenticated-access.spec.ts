import { test } from '../../fixtures/shop.fixture';
import { loginErrors } from '../../test-data/checkout';

const checkoutPath = '/checkout-step-one.html';

test('checkout page without login redirects to login', async ({ page, loginPage }) => {
  await page.goto(checkoutPath);
  await loginPage.expectError(loginErrors.accessDenied(checkoutPath));
});
