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
export function dailyRevenue(orders: readonly Order[], now: number, days = 14): readonly DailyPoint[] {
  const today = Math.floor(now / DAY) * DAY;
  const points = Array.from({ length: days }, (_, i) => ({ day: today - (days - 1 - i) * DAY, revenue: 0 }));
  const indexByDay = new Map(points.map((point, index) => [point.day, index]));

  for (const order of orders) {
    const index = indexByDay.get(Math.floor(order.placedAt / DAY) * DAY);
    if (index !== undefined) points[index] = { ...points[index], revenue: points[index].revenue + order.total };
  }
  return points;
}
