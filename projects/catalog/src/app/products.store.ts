import { Injectable, computed, signal } from '@angular/core';
import { PRODUCTS } from './data/products.data';

export const ALL_CATEGORIES = 'all';

export type SortKey = 'name' | 'price-asc' | 'price-desc';

/** Route-scoped: created when the catalog routes activate, no global footprint. */
@Injectable()
export class ProductsStore {
  private readonly products = signal(PRODUCTS);

  readonly query = signal('');
  readonly category = signal<string>(ALL_CATEGORIES);
  readonly sort = signal<SortKey>('name');

  readonly categories = computed(() => [
    ALL_CATEGORIES,
    ...new Set(this.products().map((product) => product.category)),
  ]);

  /** Product count per category (including `all`), ignoring the text query. */
  readonly categoryCounts = computed(() => {
    const counts: Record<string, number> = { [ALL_CATEGORIES]: this.products().length };
    for (const product of this.products()) {
      counts[product.category] = (counts[product.category] ?? 0) + 1;
    }
    return counts;
  });

  readonly visible = computed(() => {
    const query = this.query().trim().toLowerCase();
    const category = this.category();
    const filtered = this.products().filter(
      (product) =>
        (category === ALL_CATEGORIES || product.category === category) &&
        product.name.toLowerCase().includes(query),
    );
    switch (this.sort()) {
      case 'price-asc':
        return filtered.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return filtered.sort((a, b) => b.price - a.price);
      default:
        return filtered.sort((a, b) => a.name.localeCompare(b.name));
    }
  });

  readonly hasFilters = computed(
    () => this.query().trim() !== '' || this.category() !== ALL_CATEGORIES,
  );

  reset(): void {
    this.query.set('');
    this.category.set(ALL_CATEGORIES);
    this.sort.set('name');
  }
}
