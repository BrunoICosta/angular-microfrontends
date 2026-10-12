import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Role, SessionStore, TranslatePipe } from '@mf/shared';

interface Area {
  readonly path: string;
  readonly labelKey: string;
  readonly minimumRole: Role;
}

const AREAS: readonly Area[] = [
  { path: '/catalog', labelKey: 'shell.nav.catalog', minimumRole: 'viewer' },
  { path: '/orders', labelKey: 'shell.nav.orders', minimumRole: 'manager' },
  { path: '/analytics', labelKey: 'shell.nav.analytics', minimumRole: 'manager' },
];

@Component({
  selector: 'mf-home-page',
  imports: [RouterLink, TranslatePipe],
  template: `
    <section class="card">
      <h1>{{ 'shell.home.title' | mfTranslate: { name: userName() } }}</h1>
      <p>{{ 'shell.home.body' | mfTranslate }}</p>
      <ul class="area-grid">
        @for (area of areas(); track area.path) {
          <li>
            @if (area.allowed) {
              <a [routerLink]="area.path">{{ area.labelKey | mfTranslate }}</a>
            } @else {
              <span class="locked">
                {{ area.labelKey | mfTranslate }}
                <small>{{ 'shell.home.locked' | mfTranslate: { role: area.minimumRole } }}</small>
              </span>
            }
          </li>
        }
      </ul>
    </section>
  `,
})
export class HomePageComponent {
  private readonly session = inject(SessionStore);

  protected readonly userName = computed(() => this.session.user()?.name ?? '');
  protected readonly areas = computed(() => {
    this.session.user();
    return AREAS.map((area) => ({ ...area, allowed: this.session.hasRole(area.minimumRole) }));
  });
}
