import {
  ApplicationConfig,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  inject,
} from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { I18nService } from '@mf/shared';
import { routes } from './app.routes';
import { SHELL_TRANSLATIONS } from './core/shell.i18n';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideAppInitializer(() => inject(I18nService).register('shell', SHELL_TRANSLATIONS)),
  ],
};
