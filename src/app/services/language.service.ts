import { Injectable, signal, computed } from '@angular/core';
import { Category } from '../models/product.model';

export type Lang = 'en' | 'ar';

export interface Translations {
  title: string;
  searchPlaceholder: string;
  addTitle: string;
  nameLabel: string;
  qtyLabel: string;
  categoryLabel: string;
  addBtn: string;
  langBtn: string;
  unit: string;
}

const TRANSLATIONS: Record<Lang, Translations> = {
  en: {
    title: 'SmartStock Pro',
    searchPlaceholder: 'Search inventory...',
    addTitle: 'Add New Item',
    nameLabel: 'Item Name',
    qtyLabel: 'Qty',
    categoryLabel: 'Category',
    addBtn: 'Add to Stock',
    langBtn: 'العربية',
    unit: 'units'
  },
  ar: {
    title: 'SmartStock Pro',
    searchPlaceholder: 'ابحث في المخزن...',
    addTitle: 'إضافة عنصر جديد',
    nameLabel: 'اسم العنصر',
    qtyLabel: 'الكمية',
    categoryLabel: 'التصنيف',
    addBtn: 'إضافة للمخزن',
    langBtn: 'English',
    unit: 'قطعة'
  }
};

const CATEGORY_LABELS: Record<Lang, Record<string, string>> = {
  en: {
    All: 'All Categories',
    Electronics: 'Electronics',
    Restaurant: 'Restaurant',
    Port: 'Port Management'
  },
  ar: {
    All: 'جميع الأقسام',
    Electronics: 'الإلكترونيات',
    Restaurant: 'المطعم',
    Port: 'إدارة الميناء'
  }
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly currentLang = signal<Lang>('en');
  readonly text = computed(() => TRANSLATIONS[this.currentLang()]);
  readonly isRtl = computed(() => this.currentLang() === 'ar');

  toggleLanguage(): void {
    this.currentLang.update(lang => (lang === 'en' ? 'ar' : 'en'));
  }

  translateCategory(key: string): string {
    return CATEGORY_LABELS[this.currentLang()][key] ?? key;
  }

  getCategoryKeys(): string[] {
    return ['All', ...Object.keys(CATEGORY_LABELS.en).filter(k => k !== 'All')];
  }
}
