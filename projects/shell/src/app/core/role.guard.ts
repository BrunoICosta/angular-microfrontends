import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { Role, SessionStore } from '@mf/shared';

/** Blocks anonymous users (to /login) and users below the minimum role (to /forbidden). */
export function roleGuard(minimum: Role): CanMatchFn {
  return () => {
    const session = inject(SessionStore);
    const router = inject(Router);

    if (!session.isAuthenticated()) return router.createUrlTree(['/login']);
    return session.hasRole(minimum) || router.createUrlTree(['/forbidden']);
  };
}
