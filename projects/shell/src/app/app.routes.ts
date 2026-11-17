import { Routes } from '@angular/router';
import { remoteRoute } from './core/remote-route';
import { roleGuard } from './core/role.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadChildren: () => import('./features/login/login.routes').then((m) => m.LOGIN_ROUTES),
  },
  {
    path: 'forbidden',
    loadChildren: () =>
      import('./features/forbidden/forbidden.routes').then((m) => m.FORBIDDEN_ROUTES),
  },
  {
    path: 'home',
    canMatch: [roleGuard('viewer')],
    loadChildren: () => import('./features/home/home.routes').then((m) => m.HOME_ROUTES),
  },
  remoteRoute({
    remote: 'catalog',
    path: 'catalog',
    exposed: './routes',
    export: 'CATALOG_ROUTES',
    minimumRole: 'viewer',
  }),
  remoteRoute({
    remote: 'orders',
    path: 'orders',
    exposed: './routes',
    export: 'ORDERS_ROUTES',
    minimumRole: 'manager',
  }),
  remoteRoute({
    remote: 'analytics',
    path: 'analytics',
    exposed: './routes',
    export: 'ANALYTICS_ROUTES',
    minimumRole: 'manager',
  }),
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: '**', redirectTo: 'home' },
];
