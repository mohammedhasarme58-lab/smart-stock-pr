import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the header with brand title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.brand')?.textContent).toContain('SmartStock Pro');
  });

  it('should display product cards', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const cards = compiled.querySelectorAll('app-product-card');
    expect(cards.length).toBeGreaterThan(0);
  });

  it('should filter products by search term', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    app.onSearch('macbook');
    fixture.detectChanges();
    const filtered = app.filteredProducts();
    expect(filtered.length).toBe(1);
    expect(filtered[0].name).toContain('MacBook');
  });

  it('should filter products by category', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    app.onCategoryChange('Phones');
    fixture.detectChanges();
    const filtered = app.filteredProducts();
    expect(filtered.every(p => p.category === 'Phones')).toBe(true);
  });
});
