import { Component, computed, inject, signal } from '@angular/core';
import { CartStore, DatePipe, I18nService, MoneyPipe, SessionStore, TranslatePipe } from '@mf/shared';
import { OrdersStore } from './orders.store';

@Component({
  selector: 'mf-orders-page',
  imports: [DatePipe, MoneyPipe, TranslatePipe],
  styleUrl: './orders-page.component.scss',
  templateUrl: './orders-page.component.html',
})
export class OrdersPageComponent {
  protected readonly cart = inject(CartStore);
  protected readonly store = inject(OrdersStore);
  private readonly i18n = inject(I18nService);
  private readonly session = inject(SessionStore);

  protected readonly locale = this.session.locale;
  protected readonly canSeed = computed(() => this.session.hasRole('admin'));
  protected readonly status = signal('');

  protected checkout(): void {
    const order = this.store.checkout();
    if (order) this.status.set(this.i18n.t('orders.placed', { id: order.id }));
  }
}
