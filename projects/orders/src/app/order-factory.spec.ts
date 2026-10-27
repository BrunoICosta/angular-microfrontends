import { describe, expect, it } from 'vitest';
import { buildOrder, formatOrderId } from './order-factory';

describe('order-factory', () => {
  it('computes the total from price and quantity', () => {
    const order = buildOrder(
      'ORD-0001',
      [
        { productId: 'a', name: 'A', price: 10, quantity: 3 },
        { productId: 'b', name: 'B', price: 5.5, quantity: 2 },
      ],
      1000,
    );

    expect(order.total).toBe(41);
    expect(order.placedAt).toBe(1000);
  });

  it('pads sequence numbers', () => {
    expect(formatOrderId(7)).toBe('ORD-0007');
    expect(formatOrderId(1234)).toBe('ORD-1234');
  });
});
