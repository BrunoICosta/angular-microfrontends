import { Injectable, computed, signal } from '@angular/core';
import { PRODUCTS } from './data/products.data';

export const ALL_CATEGORIES = 'all';

/** Route-scoped: created when the catalog routes activate, no global footprint. */
@Injectable()
export class ProductsStore {
  private readonly products = signal(PRODUCTS);

  readonly query = signal('');
  readonly category = signal<string>(ALL_CATEGORIES);

  readonly categories = computed(() => [
    ALL_CATEGORIES,
    ...new Set(this.products().map((product) => product.category)),
  ]);

  readonly visible = computed(() => {
    const query = this.query().trim().toLowerCase();
    const category = this.category();
    return this.products().filter(
      (product) =>
        (category === ALL_CATEGORIES || product.category === category) &&
        product.name.toLowerCase().includes(query),
    );
  });
}
