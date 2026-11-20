import { Component, computed, inject } from '@angular/core';
import {
  DatePipe,
  IconComponent,
  IconName,
  MoneyPipe,
  SessionStore,
  TranslatePipe,
} from '@mf/shared';
import { AnalyticsStore } from './analytics.store';
import { PeriodDelta } from './metrics';
import { RevenueChartComponent } from './revenue-chart.component';

interface KpiCard {
  readonly key: string;
  readonly icon: IconName;
  readonly value: number;
  readonly money: boolean;
  readonly delta: PeriodDelta | null;
}

@Component({
  selector: 'mf-analytics-page',
  imports: [DatePipe, IconComponent, MoneyPipe, RevenueChartComponent, TranslatePipe],
  styleUrl: './analytics-page.component.scss',
  templateUrl: './analytics-page.component.html',
})
export class AnalyticsPageComponent {
  protected readonly store = inject(AnalyticsStore);

  protected readonly locale = inject(SessionStore).locale;

  protected readonly cards = computed<readonly KpiCard[]>(() => {
    const kpis = this.store.kpis();
    const comparison = this.store.comparison();
    return [
      {
        key: 'revenue',
        icon: 'dollar',
        value: kpis.revenue,
        money: true,
        delta: comparison.revenue,
      },
      {
        key: 'orders',
        icon: 'receipt',
        value: kpis.orders,
        money: false,
        delta: comparison.orders,
      },
      { key: 'items', icon: 'box', value: kpis.itemsSold, money: false, delta: null },
      { key: 'ticket', icon: 'trending', value: kpis.averageTicket, money: true, delta: null },
    ];
  });

  protected readonly maxRevenue = computed(() =>
    Math.max(...this.store.top().map((p) => p.revenue), 1),
  );

  protected tone(delta: PeriodDelta): 'success' | 'danger' | 'neutral' {
    if (delta.percentage === null || delta.percentage === 0) return 'neutral';
    return delta.percentage > 0 ? 'success' : 'danger';
  }

  protected formatDelta(delta: PeriodDelta): string {
    const value = delta.percentage ?? 0;
    return `${value > 0 ? '+' : ''}${value.toFixed(0)}%`;
  }
}
