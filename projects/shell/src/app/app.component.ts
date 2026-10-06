import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Locale, Role, SessionStore, TranslatePipe } from '@mf/shared';

interface NavItem {
  readonly path: string;
  readonly labelKey: string;
  readonly minimumRole: Role;
}

const NAV: readonly NavItem[] = [
  { path: '/home', labelKey: 'shell.nav.home', minimumRole: 'viewer' },
  { path: '/catalog', labelKey: 'shell.nav.catalog', minimumRole: 'viewer' },
  { path: '/orders', labelKey: 'shell.nav.orders', minimumRole: 'manager' },
  { path: '/analytics', labelKey: 'shell.nav.analytics', minimumRole: 'manager' },
];

@Component({
  selector: 'mf-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, TranslatePipe],
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class AppComponent {
  protected readonly session = inject(SessionStore);
  private readonly router = inject(Router);

  protected readonly nav = computed(() => {
    this.session.user();
    return NAV.filter((item) => this.session.hasRole(item.minimumRole));
  });

  protected readonly locales: readonly { code: Locale; label: string }[] = [
    { code: 'pt-BR', label: 'PT' },
    { code: 'en', label: 'EN' },
  ];

  protected signOut(): void {
    this.session.signOut();
    void this.router.navigateByUrl('/login');
  }
}
