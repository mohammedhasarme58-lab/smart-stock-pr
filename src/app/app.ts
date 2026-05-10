import { Component, inject, signal, computed } from '@angular/core';
import { ProductService } from './services/product.service';
import { LanguageService } from './services/language.service';
import { NewProductData } from './models/product.model';
import { HeaderComponent } from './components/header/header';
import { ProductCardComponent } from './components/product-card/product-card';
import { AddProductFormComponent } from './components/add-product-form/add-product-form';
import { FooterComponent } from './components/footer/footer';
import { SidenavComponent } from './components/sidenav/sidenav';
import { HeroComponent } from './components/hero/hero';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    ProductCardComponent,
    AddProductFormComponent,
    FooterComponent,
    SidenavComponent,
    HeroComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly productService = inject(ProductService);
  readonly lang = inject(LanguageService);

  readonly searchTerm = signal('');
  readonly selectedCategory = signal('All');
  readonly sidenavOpen = signal(false);

  readonly filteredProducts = computed(() => {
    let list = this.productService.allProducts();
    const term = this.searchTerm().toLowerCase();
    const cat = this.selectedCategory();

    if (cat !== 'All') {
      list = list.filter(p => p.category === cat);
    }

    if (term) {
      list = list.filter(p => p.name.toLowerCase().includes(term));
    }

    return list;
  });

  onSearch(term: string): void {
    this.searchTerm.set(term);
  }

  onCategoryChange(key: string): void {
    this.selectedCategory.set(key);
    this.sidenavOpen.set(false);
  }

  onProductAdded(data: NewProductData): void {
    this.productService.addProduct(data);
  }

  onProductRemoved(id: string): void {
    this.productService.deleteProduct(id);
  }

  toggleSidenav(): void {
    this.sidenavOpen.update(v => !v);
  }

  closeSidenav(): void {
    this.sidenavOpen.set(false);
  }
}