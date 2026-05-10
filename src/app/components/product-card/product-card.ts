import { Component, inject, input, output } from '@angular/core';
import { Product } from '../../models/product.model';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCardComponent {
  readonly lang = inject(LanguageService);
  readonly product = input.required<Product>();
  readonly removed = output<string>();

  get translatedCategory(): string {
    return this.lang.translateCategory(this.product().category);
  }

  onDelete(): void {
    this.removed.emit(this.product().id);
  }
}
