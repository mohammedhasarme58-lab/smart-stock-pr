import { Component, inject, input, output, signal } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-sidenav',
  standalone: true,
  templateUrl: './sidenav.html',
  styleUrl: './sidenav.css'
})
export class SidenavComponent {
  readonly lang = inject(LanguageService);
  private readonly productService = inject(ProductService);

  readonly isOpen = input<boolean>(false);
  readonly selectedCategory = input<string>('All');
  readonly categoryChange = output<string>();
  readonly closed = output<void>();

  readonly navItems = [
    { key: 'All', icon: '📊', labelEn: 'Dashboard', labelAr: 'لوحة التحكم' },
    { key: 'Electronics', icon: '💻', labelEn: 'Electronics', labelAr: 'الإلكترونيات' },
    { key: 'Restaurant', icon: '🍴', labelEn: 'Restaurant', labelAr: 'المطعم' },
    { key: 'Port', icon: '⚓', labelEn: 'Port Management', labelAr: 'إدارة الميناء' }
  ];

  selectCategory(key: string): void {
    this.categoryChange.emit(key);
  }

  closeSidenav(): void {
    this.closed.emit();
  }

  getCategoryCount(key: string): number {
    const products = this.productService.allProducts();
    if (key === 'All') return products.length;
    return products.filter(p => p.category === key).length;
  }
}
