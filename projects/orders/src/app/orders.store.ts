import { Injectable, InjectionToken, computed, inject } from '@angular/core';
import { CartStore, EventBusService, Order } from '@mf/shared';
import { DEMO_ORDERS, daysToMs } from './data/demo-orders.data';
import { buildOrder, formatOrderId } from './order-factory';

/** Injectable clock, so time-dependent behaviour is deterministic in tests. */
export const NOW = new InjectionToken<() => number>('NOW', { factory: () => () => Date.now() });

/** Route-scoped. Orders are not stored here: they are derived from the shared event history. */
@Injectable()
export class OrdersStore {
  private readonly bus = inject(EventBusService);
  private readonly cart = inject(CartStore);
  private readonly now = inject(NOW);

  private readonly placed = this.bus.history('order:placed');

  /** Newest first. */
  readonly orders = computed<readonly Order[]>(() =>
    this.placed()
      .map((event) => event.order)
      .reverse(),
  );

  checkout(): Order | null {
    const lines = this.cart.lines();
    if (lines.length === 0) return null;

    const order = buildOrder(this.nextId(), lines, this.now());
    this.bus.emit('order:placed', { order });
    this.cart.clear();
    return order;
  }

  seedDemo(): void {
    const now = this.now();
    for (const demo of DEMO_ORDERS) {
      const order = buildOrder(this.nextId(), demo.lines, now - daysToMs(demo.daysAgo));
      this.bus.emit('order:placed', { order });
    }
  }

  private nextId(): string {
    return formatOrderId(this.placed().length + 1);
  }
}
