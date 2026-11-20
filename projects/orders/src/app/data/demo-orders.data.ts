import { CartLine } from '@mf/shared';

const DAY = 86_400_000;

export interface DemoOrder {
  readonly daysAgo: number;
  readonly lines: readonly CartLine[];
}

const line = (productId: string, name: string, price: number, quantity: number): CartLine => ({
  productId,
  name,
  price,
  quantity,
});

/** Spread over two weeks so the analytics remote has a meaningful timeline. */
export const DEMO_ORDERS: readonly DemoOrder[] = [
  {
    daysAgo: 13,
    lines: [
      line('p-001', 'Mechanical Keyboard', 449.9, 2),
      line('p-002', 'Ergonomic Mouse', 289, 2),
    ],
  },
  { daysAgo: 11, lines: [line('p-003', '27" 4K Monitor', 2399, 1)] },
  { daysAgo: 9, lines: [line('p-007', 'Noise-Cancelling Headset', 899, 3)] },
  {
    daysAgo: 7,
    lines: [line('p-005', 'USB-C Dock', 599, 2), line('p-006', 'Laptop Stand', 189.9, 4)],
  },
  {
    daysAgo: 5,
    lines: [line('p-004', 'Ultrawide Monitor 34"', 3199, 1), line('p-009', 'Webcam 1080p', 329, 1)],
  },
  { daysAgo: 3, lines: [line('p-008', 'Studio Microphone', 749, 2)] },
  { daysAgo: 2, lines: [line('p-001', 'Mechanical Keyboard', 449.9, 3)] },
  {
    daysAgo: 1,
    lines: [line('p-010', 'Desk Lamp LED', 139.9, 5), line('p-002', 'Ergonomic Mouse', 289, 1)],
  },
  { daysAgo: 0, lines: [line('p-003', '27" 4K Monitor', 2399, 2)] },
];

export const daysToMs = (days: number): number => days * DAY;
