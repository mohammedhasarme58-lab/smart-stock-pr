import { Component, inject, input, output, computed } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { ALL_CATEGORIES } from '../../models/product.model';

@Component({
  selector: 'app-category-bar',
  standalone: true,
  templateUrl: './category-bar.html',
  styleUrl: './category-bar.css'
})
export class CategoryBarComponent {
  private readonly lang = inject(LanguageService);

  readonly selectedCategory = input<string>('All');
  readonly categoryChange = output<string>();

  readonly categoryKeys = ['All', ...ALL_CATEGORIES];

  translatedLabel(key: string): string {
    return this.lang.translateCategory(key);
  }

  select(key: string): void {
    this.categoryChange.emit(key);
  }
}
