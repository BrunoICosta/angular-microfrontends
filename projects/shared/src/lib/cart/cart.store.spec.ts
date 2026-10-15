import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { EventBusService } from '../events/event-bus.service';
import { CartStore } from './cart.store';

describe('CartStore', () => {
  const item = { productId: 'p1', name: 'Keyboard', price: 100 };

  it('merges repeated items and derives count and total', () => {
    const cart = TestBed.inject(CartStore);
    cart.add(item);
    cart.add(item);
    cart.add({ productId: 'p2', name: 'Mouse', price: 50 });

    expect(cart.lines()).toHaveLength(2);
    expect(cart.count()).toBe(3);
    expect(cart.total()).toBe(250);
  });

  it('announces additions on the event bus', () => {
    const cart = TestBed.inject(CartStore);
    cart.add(item);

    expect(TestBed.inject(EventBusService).history('cart:item-added')()).toEqual([item]);
  });

  it('removes lines and clears', () => {
    const cart = TestBed.inject(CartStore);
    cart.add(item);
    cart.remove('p1');
    expect(cart.lines()).toEqual([]);

    cart.add(item);
    cart.clear();
    expect(cart.count()).toBe(0);
  });
});
