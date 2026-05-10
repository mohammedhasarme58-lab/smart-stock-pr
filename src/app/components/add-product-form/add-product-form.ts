import { Component, inject, output } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { NewProductData, ALL_CATEGORIES, Category } from '../../models/product.model';

@Component({
  selector: 'app-add-product-form',
  standalone: true,
  templateUrl: './add-product-form.html',
  styleUrl: './add-product-form.css'
})
export class AddProductFormComponent {
  readonly lang = inject(LanguageService);
  readonly productAdded = output<NewProductData>();
  readonly categories = ALL_CATEGORIES;

  translatedCategory(key: string): string {
    return this.lang.translateCategory(key);
  }

  onSubmit(nameInput: HTMLInputElement, qtyInput: HTMLInputElement, catSelect: HTMLSelectElement): void {
    const name = nameInput.value.trim();
    const qty = Number(qtyInput.value);

    if (!name || !qty || qty <= 0) return;

    this.productAdded.emit({
      name,
      quantity: qty,
      category: (catSelect.value as Category) || 'Electronics'
    });

    nameInput.value = '';
    qtyInput.value = '';
    catSelect.selectedIndex = 0;
  }
}
