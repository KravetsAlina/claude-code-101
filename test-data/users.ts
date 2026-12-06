export interface ShopUser {
  username: string;
  password: string;
}

// Public demo account listed on the saucedemo login page.
export const standardUser: ShopUser = {
  username: 'standard_user',
  password: 'secret_sauce',
};
