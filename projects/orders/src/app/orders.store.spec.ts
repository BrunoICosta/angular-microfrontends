import { TestBed } from '@angular/core/testing';
import { CartStore, EventBusService } from '@mf/shared';
import { beforeEach, describe, expect, it } from 'vitest';
import { NOW, OrdersStore } from './orders.store';

describe('OrdersStore', () => {
  let store: OrdersStore;
  let cart: CartStore;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [OrdersStore, { provide: NOW, useValue: () => 1_000_000 }],
    });
    store = TestBed.inject(OrdersStore);
    cart = TestBed.inject(CartStore);
  });

  it('does nothing for an empty cart', () => {
    expect(store.checkout()).toBeNull();
    expect(store.orders()).toEqual([]);
  });

  it('turns the cart into an order, announces it and empties the cart', () => {
    cart.add({ productId: 'p1', name: 'Keyboard', price: 100 });
    cart.add({ productId: 'p1', name: 'Keyboard', price: 100 });

    const order = store.checkout();

    expect(order).toMatchObject({ id: 'ORD-0001', total: 200, placedAt: 1_000_000 });
    expect(cart.count()).toBe(0);
    expect(TestBed.inject(EventBusService).history('order:placed')()).toHaveLength(1);
  });

  it('lists newest orders first and seeds demo data', () => {
    store.seedDemo();

    const orders = store.orders();
    expect(orders.length).toBeGreaterThan(5);
    expect(orders[0].placedAt).toBeGreaterThan(orders[orders.length - 1].placedAt);
  });
});
