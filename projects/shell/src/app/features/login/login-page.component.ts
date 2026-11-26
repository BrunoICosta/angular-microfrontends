import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IconComponent, Role, SessionStore, TranslatePipe, User } from '@mf/shared';
import { ArchitectureDiagramComponent } from '../home/architecture-diagram.component';

const DEMO_USERS: Record<Role, User> = {
  admin: { id: 'u-admin', name: 'Marina Alves', role: 'admin' },
  manager: { id: 'u-manager', name: 'Rafael Souza', role: 'manager' },
  viewer: { id: 'u-viewer', name: 'Camila Rocha', role: 'viewer' },
};

@Component({
  selector: 'mf-login-page',
  imports: [ArchitectureDiagramComponent, IconComponent, TranslatePipe],
  styleUrl: './login-page.component.scss',
  templateUrl: './login-page.component.html',
})
export class LoginPageComponent {
  private readonly session = inject(SessionStore);
  private readonly router = inject(Router);

  protected readonly roles: readonly Role[] = ['admin', 'manager', 'viewer'];
  protected readonly points = ['shell.login.point1', 'shell.login.point2', 'shell.login.point3'];
  protected readonly demoUsers = DEMO_USERS;

  protected signIn(role: Role): void {
    this.session.signIn(DEMO_USERS[role]);
    void this.router.navigateByUrl('/home');
  }
}
