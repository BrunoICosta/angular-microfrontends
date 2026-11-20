import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  CartStore,
  DatePipe,
  I18nService,
  IconComponent,
  MoneyPipe,
  SessionStore,
  ToastService,
  TranslatePipe,
} from '@mf/shared';
import { OrdersStore } from './orders.store';

@Component({
  selector: 'mf-orders-page',
  imports: [DatePipe, IconComponent, MoneyPipe, RouterLink, TranslatePipe],
  styleUrl: './orders-page.component.scss',
  templateUrl: './orders-page.component.html',
})
export class OrdersPageComponent {
  protected readonly cart = inject(CartStore);
  protected readonly store = inject(OrdersStore);
  private readonly i18n = inject(I18nService);
  private readonly session = inject(SessionStore);
  private readonly toast = inject(ToastService);

  protected readonly locale = this.session.locale;
  protected readonly canSeed = computed(() => this.session.hasRole('admin'));
  protected readonly revenue = computed(() =>
    this.store.orders().reduce((sum, order) => sum + order.total, 0),
  );

  protected checkout(): void {
    const order = this.store.checkout();
    if (order) this.toast.show(this.i18n.t('orders.placed', { id: order.id }), 'success');
  }

  protected seed(): void {
    this.store.seedDemo();
    this.toast.show(this.i18n.t('orders.seeded'), 'info');
  }
}
