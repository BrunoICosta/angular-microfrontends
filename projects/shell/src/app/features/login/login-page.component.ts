import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Role, SessionStore, TranslatePipe, User } from '@mf/shared';

const DEMO_USERS: Record<Role, User> = {
  admin: { id: 'u-admin', name: 'Marina Alves', role: 'admin' },
  manager: { id: 'u-manager', name: 'Rafael Souza', role: 'manager' },
  viewer: { id: 'u-viewer', name: 'Camila Rocha', role: 'viewer' },
};

@Component({
  selector: 'mf-login-page',
  imports: [TranslatePipe],
  template: `
    <section class="card narrow">
      <h1>{{ 'shell.login.title' | mfTranslate }}</h1>
      <p>{{ 'shell.login.subtitle' | mfTranslate }}</p>
      <div class="actions">
        @for (role of roles; track role) {
          <button type="button" (click)="signIn(role)">
            {{ 'shell.login.' + role | mfTranslate }}
          </button>
        }
      </div>
    </section>
  `,
})
export class LoginPageComponent {
  private readonly session = inject(SessionStore);
  private readonly router = inject(Router);

  protected readonly roles: readonly Role[] = ['admin', 'manager', 'viewer'];

  protected signIn(role: Role): void {
    this.session.signIn(DEMO_USERS[role]);
    void this.router.navigateByUrl('/home');
  }
}
