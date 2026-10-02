import { Injectable, inject } from '@angular/core';
import { Locale } from '../contracts/domain';
import { SessionStore } from '../session/session.store';

export type Dictionary = Readonly<Record<string, string>>;
export type Translations = Readonly<Record<Locale, Dictionary>>;

/**
 * Each micro-frontend registers its own namespaced dictionary, so remotes
 * ship their own copy and the shell only owns the active locale.
 */
@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly session = inject(SessionStore);
  private readonly dictionaries = new Map<string, Translations>();

  register(scope: string, translations: Translations): void {
    this.dictionaries.set(scope, translations);
  }

  /** Reads the locale signal, so templates and computeds re-evaluate on change. */
  t(key: string, params: Readonly<Record<string, string | number>> = {}): string {
    const locale = this.session.locale();
    const [scope] = key.split('.');
    const text = this.dictionaries.get(scope)?.[locale]?.[key] ?? key;
    return text.replace(/\{(\w+)\}/g, (_, name: string) => String(params[name] ?? `{${name}}`));
  }
}
