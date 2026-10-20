import { Routes } from '@angular/router';
import { CATALOG_ROUTES } from './catalog.routes';

export const routes: Routes = [{ path: '', children: CATALOG_ROUTES }];
