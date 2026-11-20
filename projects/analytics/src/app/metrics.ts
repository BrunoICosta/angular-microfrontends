import { Order } from '@mf/shared';

const DAY = 86_400_000;

export interface Kpis {
  readonly revenue: number;
  readonly orders: number;
  readonly itemsSold: number;
  readonly averageTicket: number;
}

export interface ProductRank {
  readonly productId: string;
  readonly name: string;
  readonly revenue: number;
  readonly units: number;
}

export interface DailyPoint {
  /** Start of the UTC day, epoch ms. */
  readonly day: number;
  readonly revenue: number;
}

export function computeKpis(orders: readonly Order[]): Kpis {
  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  const itemsSold = orders.reduce(
    (sum, order) => sum + order.lines.reduce((units, line) => units + line.quantity, 0),
    0,
  );
  return {
    revenue,
    orders: orders.length,
    itemsSold,
    averageTicket: orders.length === 0 ? 0 : revenue / orders.length,
  };
}

export function topProducts(orders: readonly Order[], limit = 5): readonly ProductRank[] {
  const byProduct = new Map<string, ProductRank>();
  for (const line of orders.flatMap((order) => order.lines)) {
    const current = byProduct.get(line.productId);
    byProduct.set(line.productId, {
      productId: line.productId,
      name: line.name,
      revenue: (current?.revenue ?? 0) + line.price * line.quantity,
      units: (current?.units ?? 0) + line.quantity,
    });
  }
  return [...byProduct.values()].sort((a, b) => b.revenue - a.revenue).slice(0, limit);
}

/** One point per UTC day for the `days` days ending at `now`, zero-filled. */
export function dailyRevenue(
  orders: readonly Order[],
  now: number,
  days = 14,
): readonly DailyPoint[] {
  const today = Math.floor(now / DAY) * DAY;
  const points = Array.from({ length: days }, (_, i) => ({
    day: today - (days - 1 - i) * DAY,
    revenue: 0,
  }));
  const indexByDay = new Map(points.map((point, index) => [point.day, index]));

  for (const order of orders) {
    const index = indexByDay.get(Math.floor(order.placedAt / DAY) * DAY);
    if (index !== undefined)
      points[index] = { ...points[index], revenue: points[index].revenue + order.total };
  }
  return points;
}

export interface PeriodDelta {
  readonly current: number;
  readonly previous: number;
  /** Relative change in percent; `null` when there is no previous value to compare against. */
  readonly percentage: number | null;
}

export interface PeriodComparison {
  readonly revenue: PeriodDelta;
  readonly orders: PeriodDelta;
}

export function percentageChange(current: number, previous: number): number | null {
  if (previous === 0) return current === 0 ? 0 : null;
  return ((current - previous) / previous) * 100;
}

/** Compares the `days` days ending at `now` against the `days` days before them (UTC days). */
export function periodComparison(
  orders: readonly Order[],
  now: number,
  days = 7,
): PeriodComparison {
  const today = Math.floor(now / DAY) * DAY;
  const currentStart = today - (days - 1) * DAY;
  const previousStart = currentStart - days * DAY;
  const end = today + DAY;

  const tally = (from: number, to: number): { revenue: number; orders: number } =>
    orders
      .filter((order) => order.placedAt >= from && order.placedAt < to)
      .reduce((acc, order) => ({ revenue: acc.revenue + order.total, orders: acc.orders + 1 }), {
        revenue: 0,
        orders: 0,
      });

  const current = tally(currentStart, end);
  const previous = tally(previousStart, currentStart);
  const delta = (key: 'revenue' | 'orders'): PeriodDelta => ({
    current: current[key],
    previous: previous[key],
    percentage: percentageChange(current[key], previous[key]),
  });
  return { revenue: delta('revenue'), orders: delta('orders') };
}

/** Rounds `value` up to a "nice" axis maximum (1, 2, 2.5, 5 or 10 times a power of ten). */
export function niceCeil(value: number): number {
  if (value <= 0) return 1;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const normalized = value / magnitude;
  const step = [1, 2, 2.5, 5, 10].find((candidate) => normalized <= candidate + 1e-9) ?? 10;
  return step * magnitude;
}
