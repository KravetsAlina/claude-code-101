export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const customer: CustomerInfo = {
  firstName: 'Jane',
  lastName: 'Doe',
  postalCode: '10001',
};

export const checkoutErrors = {
  firstNameRequired: 'Error: First Name is required',
  lastNameRequired: 'Error: Last Name is required',
  postalCodeRequired: 'Error: Postal Code is required',
};

export const TAX_RATE = 0.08;

export const orderInfo = {
  payment: 'SauceCard #31337',
  shipping: 'Free Pony Express Delivery!',
};

export const orderComplete = {
  heading: 'Thank you for your order!',
  message: 'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
};

export const loginErrors = {
  accessDenied: (path: string) => `Epic sadface: You can only access '${path}' when you are logged in.`,
};
