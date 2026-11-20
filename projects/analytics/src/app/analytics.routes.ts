import { inject, provideEnvironmentInitializer } from '@angular/core';
import { Routes } from '@angular/router';
import { I18nService } from '@mf/shared';
import { ANALYTICS_TRANSLATIONS } from './analytics.i18n';
import { AnalyticsStore } from './analytics.store';

/** Public contract of this remote, exposed through federation as `./routes`. */
export const ANALYTICS_ROUTES: Routes = [
  {
    path: '',
    providers: [
      AnalyticsStore,
      provideEnvironmentInitializer(() =>
        inject(I18nService).register('analytics', ANALYTICS_TRANSLATIONS),
      ),
    ],
    loadComponent: () => import('./analytics-page.component').then((m) => m.AnalyticsPageComponent),
  },
];
