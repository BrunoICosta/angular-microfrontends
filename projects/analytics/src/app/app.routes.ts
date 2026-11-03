import { Routes } from '@angular/router';
import { ANALYTICS_ROUTES } from './analytics.routes';

export const routes: Routes = [{ path: '', children: ANALYTICS_ROUTES }];
