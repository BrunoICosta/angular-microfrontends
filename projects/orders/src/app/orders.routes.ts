import { inject, provideEnvironmentInitializer } from '@angular/core';
import { Routes } from '@angular/router';
import { I18nService } from '@mf/shared';
import { ORDERS_TRANSLATIONS } from './orders.i18n';
import { OrdersStore } from './orders.store';

/** Public contract of this remote, exposed through federation as `./routes`. */
export const ORDERS_ROUTES: Routes = [
  {
    path: '',
    providers: [
      OrdersStore,
      provideEnvironmentInitializer(() =>
        inject(I18nService).register('orders', ORDERS_TRANSLATIONS),
      ),
    ],
    loadComponent: () => import('./orders-page.component').then((m) => m.OrdersPageComponent),
  },
];
