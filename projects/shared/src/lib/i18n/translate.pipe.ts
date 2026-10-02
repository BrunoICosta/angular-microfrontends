import { Pipe, PipeTransform, inject } from '@angular/core';
import { I18nService } from './i18n.service';

/** Impure on purpose: output depends on the locale signal, not only on the input. */
@Pipe({ name: 'mfTranslate', pure: false })
export class TranslatePipe implements PipeTransform {
  private readonly i18n = inject(I18nService);

  transform(key: string, params?: Readonly<Record<string, string | number>>): string {
    return this.i18n.t(key, params);
  }
}
