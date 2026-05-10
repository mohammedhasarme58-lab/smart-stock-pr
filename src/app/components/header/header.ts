import { Component, inject, output } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  readonly lang = inject(LanguageService);
  readonly search = output<string>();
  readonly menuToggle = output<void>();

  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.search.emit(input.value);
  }

  onMenuClick(): void {
    this.menuToggle.emit();
  }
}
