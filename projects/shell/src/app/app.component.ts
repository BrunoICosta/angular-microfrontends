import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  IconComponent,
  LanguageSwitcherComponent,
  SessionStore,
  ThemeService,
  ToastOutletComponent,
  TranslatePipe,
} from '@mf/shared';
import { NAV_ITEMS, findNavItem } from './core/navigation';

@Component({
  selector: 'mf-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    TranslatePipe,
    IconComponent,
    LanguageSwitcherComponent,
    ToastOutletComponent,
  ],
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class AppComponent {
  protected readonly session = inject(SessionStore);
  protected readonly theme = inject(ThemeService);
  private readonly router = inject(Router);

  protected readonly menuOpen = signal(false);

  private readonly url = signal(this.router.url);

  constructor() {
    // Plain subscription instead of toSignal(): the rxjs-interop entry point is not part
    // of the federation import map, so we avoid depending on it in the host.
    const subscription = this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) this.url.set(event.urlAfterRedirects);
    });
    inject(DestroyRef).onDestroy(() => subscription.unsubscribe());
  }

  protected readonly nav = computed(() => {
    this.session.user();
    return NAV_ITEMS.filter((item) => this.session.hasRole(item.minimumRole));
  });

  protected readonly current = computed(() => findNavItem(this.url()));

  protected readonly initials = computed(() =>
    (this.session.user()?.name ?? '')
      .split(' ')
      .map((part) => part[0])
      .slice(0, 2)
      .join(''),
  );

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected signOut(): void {
    this.closeMenu();
    this.session.signOut();
    void this.router.navigateByUrl('/login');
  }
}
