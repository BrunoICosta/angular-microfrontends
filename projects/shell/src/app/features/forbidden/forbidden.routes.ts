import { Routes } from '@angular/router';

export const FORBIDDEN_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./forbidden-page.component').then((m) => m.ForbiddenPageComponent),
  },
];
