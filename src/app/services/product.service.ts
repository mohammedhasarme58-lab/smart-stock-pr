import { Injectable, signal } from '@angular/core';
import { Product, NewProductData } from '../models/product.model';

const STORAGE_KEY = 'smartstock_products';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly products = signal<Product[]>(this.loadFromStorage());

  readonly allProducts = this.products.asReadonly();

  addProduct(data: NewProductData): void {
    const product: Product = {
      id: crypto.randomUUID(),
      ...data
    };
    this.products.update(list => [...list, product]);
    this.persist();
  }

  deleteProduct(id: string): void {
    this.products.update(list => list.filter(p => p.id !== id));
    this.persist();
  }

  private loadFromStorage(): Product[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: Product[] = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to load products:', e);
    }
    const defaults = this.getDefaults();
    this.persistData(defaults);
    return defaults;
  }

  private getDefaults(): Product[] {
    return [
      { id: crypto.randomUUID(), name: 'iPhone 15 Pro', quantity: 25, category: 'Electronics' },
      { id: crypto.randomUUID(), name: 'Pizza Oven', quantity: 3, category: 'Restaurant' },
      { id: crypto.randomUUID(), name: 'Container Crane', quantity: 1, category: 'Port' },
      { id: crypto.randomUUID(), name: 'Coffee Machine', quantity: 8, category: 'Restaurant' },
      { id: crypto.randomUUID(), name: 'Cargo Ship Model', quantity: 5, category: 'Port' }
    ];
  }

  private persist(): void {
    this.persistData(this.products());
  }

  private persistData(data: Product[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('Failed to save products:', e);
    }
  }
}
