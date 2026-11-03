import { Injectable, InjectionToken, computed, inject } from '@angular/core';
import { EventBusService } from '@mf/shared';
import { computeKpis, dailyRevenue, topProducts } from './metrics';

export const NOW = new InjectionToken<() => number>('NOW', { factory: () => () => Date.now() });

/** Read model over the shared `order:placed` log. Never talks to the orders remote directly. */
@Injectable()
export class AnalyticsStore {
  private readonly now = inject(NOW);
  private readonly placed = inject(EventBusService).history('order:placed');
  private readonly orders = computed(() => this.placed().map((event) => event.order));

  readonly kpis = computed(() => computeKpis(this.orders()));
  readonly top = computed(() => topProducts(this.orders()));
  readonly daily = computed(() => dailyRevenue(this.orders(), this.now()));
  readonly hasData = computed(() => this.orders().length > 0);
}
