import { Component, computed, input, signal } from '@angular/core';
import { DatePipe, Locale, MoneyPipe } from '@mf/shared';
import { DailyPoint, niceCeil } from './metrics';

const WIDTH = 480;
const HEIGHT = 240;
const MARGIN = { top: 12, right: 8, bottom: 26, left: 52 };
const TICKS = 4;
const TOOLTIP = { width: 116, height: 40 };

@Component({
  selector: 'mf-revenue-chart',
  imports: [DatePipe, MoneyPipe],
  styleUrl: './revenue-chart.component.scss',
  templateUrl: './revenue-chart.component.html',
})
export class RevenueChartComponent {
  readonly points = input.required<readonly DailyPoint[]>();
  readonly locale = input.required<Locale>();
  readonly label = input.required<string>();

  protected readonly width = WIDTH;
  protected readonly height = HEIGHT;
  protected readonly left = MARGIN.left;
  protected readonly right = WIDTH - MARGIN.right;
  protected readonly baseline = HEIGHT - MARGIN.bottom;
  protected readonly tooltipSize = TOOLTIP;
  protected readonly active = signal<number | null>(null);

  private readonly plotHeight = HEIGHT - MARGIN.top - MARGIN.bottom;
  private readonly max = computed(() =>
    niceCeil(Math.max(...this.points().map((p) => p.revenue), 0)),
  );

  protected readonly ticks = computed(() =>
    Array.from({ length: TICKS + 1 }, (_, i) => {
      const value = (this.max() / TICKS) * i;
      return { value, y: this.baseline - (value / this.max()) * this.plotHeight };
    }),
  );

  protected readonly bars = computed(() => {
    const points = this.points();
    const slot = (this.right - this.left) / points.length;
    const barWidth = slot * 0.62;
    return points.map((point, index) => {
      const height = (point.revenue / this.max()) * this.plotHeight;
      const x = this.left + index * slot + (slot - barWidth) / 2;
      return {
        ...point,
        index,
        x,
        width: barWidth,
        center: x + barWidth / 2,
        y: this.baseline - height,
        height,
        today: index === points.length - 1,
        /** Narrow screens show every third label, always including today. */
        major: (points.length - 1 - index) % 3 === 0,
      };
    });
  });

  protected readonly tooltip = computed(() => {
    const index = this.active();
    const bar = index === null ? undefined : this.bars()[index];
    if (!bar) return null;
    const x = Math.min(
      Math.max(bar.center - TOOLTIP.width / 2, this.left),
      this.right - TOOLTIP.width,
    );
    const y = Math.max(bar.y - TOOLTIP.height - 6, 0);
    return { x, y, day: bar.day, revenue: bar.revenue };
  });
}
