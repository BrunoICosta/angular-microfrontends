import { Order } from '@mf/shared';
import { describe, expect, it } from 'vitest';
import {
  computeKpis,
  dailyRevenue,
  niceCeil,
  percentageChange,
  periodComparison,
  topProducts,
} from './metrics';

const DAY = 86_400_000;
const NOW = 20 * DAY + 5_000;

const orders: readonly Order[] = [
  {
    id: 'o1',
    placedAt: NOW,
    total: 300,
    lines: [
      { productId: 'a', name: 'A', price: 100, quantity: 2 },
      { productId: 'b', name: 'B', price: 50, quantity: 2 },
    ],
  },
  {
    id: 'o2',
    placedAt: NOW - 2 * DAY,
    total: 100,
    lines: [{ productId: 'a', name: 'A', price: 100, quantity: 1 }],
  },
];

describe('metrics', () => {
  it('computes kpis and tolerates an empty list', () => {
    expect(computeKpis(orders)).toEqual({
      revenue: 400,
      orders: 2,
      itemsSold: 5,
      averageTicket: 200,
    });
    expect(computeKpis([]).averageTicket).toBe(0);
  });

  it('ranks products by revenue', () => {
    const [first, second] = topProducts(orders);
    expect(first).toMatchObject({ productId: 'a', revenue: 300, units: 3 });
    expect(second).toMatchObject({ productId: 'b', revenue: 100 });
  });

  it('buckets revenue per day, zero-filled and ordered', () => {
    const points = dailyRevenue(orders, NOW, 5);

    expect(points).toHaveLength(5);
    expect(points.map((p) => p.revenue)).toEqual([0, 0, 100, 0, 300]);
    expect(points[4].day).toBe(20 * DAY);
  });

  it('ignores orders outside the window', () => {
    const old: Order = { ...orders[0], placedAt: NOW - 30 * DAY };
    expect(dailyRevenue([old], NOW, 5).every((p) => p.revenue === 0)).toBe(true);
  });

  it('compares the last 7 days with the previous 7', () => {
    const old: Order = { ...orders[0], id: 'o3', placedAt: NOW - 9 * DAY, total: 50 };
    const result = periodComparison([...orders, old], NOW);

    expect(result.revenue).toEqual({ current: 400, previous: 50, percentage: 700 });
    expect(result.orders).toEqual({ current: 2, previous: 1, percentage: 100 });
  });

  it('handles an empty previous period', () => {
    const result = periodComparison(orders, NOW);
    expect(result.revenue.previous).toBe(0);
    expect(result.revenue.percentage).toBeNull();
    expect(percentageChange(0, 0)).toBe(0);
    expect(percentageChange(50, 100)).toBe(-50);
  });

  it('rounds the axis maximum up to a nice number', () => {
    expect(niceCeil(0)).toBe(1);
    expect(niceCeil(87)).toBe(100);
    expect(niceCeil(1200)).toBe(2000);
    expect(niceCeil(2300)).toBe(2500);
    expect(niceCeil(4100)).toBe(5000);
    expect(niceCeil(5000)).toBe(5000);
  });

  it('compares the last 7 days with the previous 7', () => {
    const old: Order = { ...orders[0], id: 'o3', placedAt: NOW - 9 * DAY, total: 50 };
    const result = periodComparison([...orders, old], NOW);

    expect(result.revenue).toEqual({ current: 400, previous: 50, percentage: 700 });
    expect(result.orders).toEqual({ current: 2, previous: 1, percentage: 100 });
  });

  it('handles an empty previous period', () => {
    const result = periodComparison(orders, NOW);
    expect(result.revenue.previous).toBe(0);
    expect(result.revenue.percentage).toBeNull();
    expect(percentageChange(0, 0)).toBe(0);
    expect(percentageChange(50, 100)).toBe(-50);
  });

  it('rounds the axis maximum up to a nice number', () => {
    expect(niceCeil(0)).toBe(1);
    expect(niceCeil(87)).toBe(100);
    expect(niceCeil(1200)).toBe(2000);
    expect(niceCeil(2300)).toBe(2500);
    expect(niceCeil(4100)).toBe(5000);
    expect(niceCeil(5000)).toBe(5000);
  });
});
