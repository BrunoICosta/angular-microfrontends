import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { SessionStore, TranslatePipe } from '@mf/shared';
import { AnalyticsStore } from './analytics.store';

const CHART_HEIGHT = 160;

@Component({
  selector: 'mf-analytics-page',
  imports: [CurrencyPipe, DatePipe, TranslatePipe],
  styleUrl: './analytics-page.component.scss',
  templateUrl: './analytics-page.component.html',
})
export class AnalyticsPageComponent {
  protected readonly store = inject(AnalyticsStore);
  private readonly session = inject(SessionStore);

  protected readonly locale = this.session.locale;
  protected readonly currencyCode = computed(() => (this.locale() === 'pt-BR' ? 'BRL' : 'USD'));
  protected readonly chartHeight = CHART_HEIGHT;

  protected readonly bars = computed(() => {
    const points = this.store.daily();
    const max = Math.max(...points.map((point) => point.revenue), 1);
    const width = 100 / points.length;
    return points.map((point, index) => {
      const height = (point.revenue / max) * CHART_HEIGHT;
      return { ...point, x: index * width + width * 0.15, width: width * 0.7, y: CHART_HEIGHT - height, height };
    });
  });
}
