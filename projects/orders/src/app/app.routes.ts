import { Routes } from '@angular/router';
import { ORDERS_ROUTES } from './orders.routes';

export const routes: Routes = [{ path: '', children: ORDERS_ROUTES }];
