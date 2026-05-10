export type Category = 'Electronics' | 'Restaurant' | 'Port';

export const ALL_CATEGORIES: Category[] = ['Electronics', 'Restaurant', 'Port'];

export interface Product {
  id: string;
  name: string;
  quantity: number;
  category: Category;
}

export interface NewProductData {
  name: string;
  quantity: number;
  category: Category;
}
