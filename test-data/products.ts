export interface Product {
  name: string;
  price: number;
}

export const backpack: Product = { name: 'Sauce Labs Backpack', price: 29.99 };
export const bikeLight: Product = { name: 'Sauce Labs Bike Light', price: 9.99 };
export const boltTShirt: Product = { name: 'Sauce Labs Bolt T-Shirt', price: 15.99 };

export function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
