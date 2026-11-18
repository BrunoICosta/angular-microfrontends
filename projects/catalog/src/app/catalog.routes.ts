import { inject, provideEnvironmentInitializer } from '@angular/core';
import { Routes } from '@angular/router';
import { I18nService } from '@mf/shared';
import { CATALOG_TRANSLATIONS } from './catalog.i18n';
import { ProductsStore } from './products.store';

/** Public contract of this remote, exposed through federation as `./routes`. */
export const CATALOG_ROUTES: Routes = [
  {
    path: '',
    providers: [
      ProductsStore,
      provideEnvironmentInitializer(() =>
        inject(I18nService).register('catalog', CATALOG_TRANSLATIONS),
      ),
    ],
    loadComponent: () => import('./catalog-page.component').then((m) => m.CatalogPageComponent),
  },
];
