import { Locator, Page, expect } from '@playwright/test';
import { ShopUser } from '../test-data/users';

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(private page: Page) {
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.error = page.getByTestId('error');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(user: ShopUser) {
    await this.username.fill(user.username);
    await this.password.fill(user.password);
    await this.loginButton.click();
  }

  async expectError(message: string) {
    await expect(this.page).toHaveURL('/');
    await expect(this.loginButton).toBeVisible();
    await expect(this.error).toHaveText(message);
  }
}
