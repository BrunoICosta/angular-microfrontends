import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ProductsStore } from './products.store';

describe('ProductsStore', () => {
  let store: ProductsStore;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [ProductsStore] });
    store = TestBed.inject(ProductsStore);
  });

  it('lists every product by default and exposes unique categories', () => {
    expect(store.visible().length).toBeGreaterThan(5);
    expect(store.categories()[0]).toBe('all');
    expect(new Set(store.categories()).size).toBe(store.categories().length);
  });

  it('filters by category and text together, case-insensitively', () => {
    store.category.set('displays');
    store.query.set('ULTRAWIDE');

    expect(store.visible().map((p) => p.id)).toEqual(['p-004']);
  });

  it('returns nothing when no product matches', () => {
    store.query.set('zzz');
    expect(store.visible()).toEqual([]);
  });
});
