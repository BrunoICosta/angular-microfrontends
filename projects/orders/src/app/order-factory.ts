import { CartLine, Order } from '@mf/shared';

/** Pure: same cart + id + clock always produce the same order. */
export function buildOrder(id: string, lines: readonly CartLine[], placedAt: number): Order {
  return {
    id,
    lines,
    total: lines.reduce((sum, line) => sum + line.price * line.quantity, 0),
    placedAt,
  };
}

export function formatOrderId(sequence: number): string {
  return `ORD-${String(sequence).padStart(4, '0')}`;
}
