import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  BusEntry,
  CartStore,
  EventBusService,
  I18nService,
  IconComponent,
  SessionStore,
  TranslatePipe,
  formatMoney,
} from '@mf/shared';
import { NAV_ITEMS } from '../../core/navigation';
import { ArchitectureDiagramComponent } from './architecture-diagram.component';

interface ActivityRow {
  readonly key: string;
  readonly at: number;
  readonly text: string;
  readonly icon: 'cart' | 'receipt' | 'zap';
}

@Component({
  selector: 'mf-home-page',
  imports: [RouterLink, IconComponent, TranslatePipe, ArchitectureDiagramComponent],
  styleUrl: './home-page.component.scss',
  templateUrl: './home-page.component.html',
})
export class HomePageComponent {
  private readonly session = inject(SessionStore);
  private readonly bus = inject(EventBusService);
  private readonly i18n = inject(I18nService);
  protected readonly cart = inject(CartStore);

  protected readonly locale = this.session.locale;
  protected readonly userName = computed(() => this.session.user()?.name.split(' ')[0] ?? '');

  protected readonly areas = computed(() => {
    this.session.user();
    return NAV_ITEMS.filter((item) => item.remote).map((item) => ({
      ...item,
      allowed: this.session.hasRole(item.minimumRole),
    }));
  });

  protected readonly ordersPlaced = computed(() => this.bus.history('order:placed')().length);
  protected readonly eventCount = computed(() => this.bus.feed().length);

  protected readonly activity = computed<readonly ActivityRow[]>(() => {
    this.locale();
    return this.bus
      .feed()
      .map((entry, index) => this.toRow(entry, index))
      .reverse()
      .slice(0, 6);
  });

  private toRow(entry: BusEntry, index: number): ActivityRow {
    const key = `${entry.at}-${index}`;
    switch (entry.topic) {
      case 'cart:item-added':
        return {
          key,
          at: entry.at,
          icon: 'cart',
          text: this.i18n.t('shell.home.activity.cart', { name: entry.payload.name }),
        };
      case 'order:placed':
        return {
          key,
          at: entry.at,
          icon: 'receipt',
          text: this.i18n.t('shell.home.activity.order', {
            id: entry.payload.order.id,
            total: formatMoney(entry.payload.order.total, this.locale()),
          }),
        };
      case 'session:locale-changed':
        return {
          key,
          at: entry.at,
          icon: 'zap',
          text: this.i18n.t('shell.home.activity.locale', { locale: entry.payload.locale }),
        };
    }
  }
}
