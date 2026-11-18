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

  it('sorts by name by default and by price on demand', () => {
    const names = store.visible().map((p) => p.name);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));

    store.sort.set('price-asc');
    const asc = store.visible().map((p) => p.price);
    expect(asc).toEqual([...asc].sort((a, b) => a - b));

    store.sort.set('price-desc');
    const desc = store.visible().map((p) => p.price);
    expect(desc).toEqual([...desc].sort((a, b) => b - a));
  });

  it('counts products per category, independent of the text query', () => {
    store.query.set('zzz');
    const counts = store.categoryCounts();

    expect(counts['all']).toBe(10);
    expect(counts['displays']).toBe(2);
    expect(counts['peripherals']).toBe(3);
  });

  it('reset clears query, category and sort', () => {
    store.query.set('x');
    store.category.set('audio');
    store.sort.set('price-desc');
    expect(store.hasFilters()).toBe(true);

    store.reset();

    expect(store.query()).toBe('');
    expect(store.category()).toBe('all');
    expect(store.sort()).toBe('name');
    expect(store.hasFilters()).toBe(false);
  });
});
