import { Injectable, computed, inject, signal } from '@angular/core';
import { Locale, Role, User } from '../contracts/domain';
import { EventBusService } from '../events/event-bus.service';

const ROLE_RANK: Record<Role, number> = { viewer: 0, manager: 1, admin: 2 };

@Injectable({ providedIn: 'root' })
export class SessionStore {
  private readonly bus = inject(EventBusService);

  private readonly _user = signal<User | null>(null);
  private readonly _locale = signal<Locale>('pt-BR');

  readonly user = this._user.asReadonly();
  readonly locale = this._locale.asReadonly();
  readonly isAuthenticated = computed(() => this._user() !== null);

  signIn(user: User): void {
    this._user.set(user);
  }

  signOut(): void {
    this._user.set(null);
  }

  setLocale(locale: Locale): void {
    if (locale === this._locale()) return;
    this._locale.set(locale);
    this.bus.emit('session:locale-changed', { locale });
  }

  /** True when the current user has at least the given role. */
  hasRole(minimum: Role): boolean {
    const user = this._user();
    return user !== null && ROLE_RANK[user.role] >= ROLE_RANK[minimum];
  }
}
