import { TestBed } from '@angular/core/testing';
import {
  PartialMatchRouteSnapshot,
  Route,
  Router,
  UrlSegment,
  UrlTree,
  provideRouter,
} from '@angular/router';
import { SessionStore } from '@mf/shared';
import { beforeEach, describe, expect, it } from 'vitest';
import { roleGuard } from './role.guard';

describe('roleGuard', () => {
  let session: SessionStore;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    session = TestBed.inject(SessionStore);
    router = TestBed.inject(Router);
  });

  const run = (minimum: 'viewer' | 'manager' | 'admin') =>
    TestBed.runInInjectionContext(() =>
      roleGuard(minimum)({} as Route, [] as UrlSegment[], {} as PartialMatchRouteSnapshot),
    );

  it('sends anonymous users to /login', () => {
    const result = run('viewer') as UrlTree;
    expect(router.serializeUrl(result)).toBe('/login');
  });

  it('sends under-privileged users to /forbidden', () => {
    session.signIn({ id: '1', name: 'Camila', role: 'viewer' });
    const result = run('manager') as UrlTree;
    expect(router.serializeUrl(result)).toBe('/forbidden');
  });

  it('allows users meeting the minimum role', () => {
    session.signIn({ id: '2', name: 'Rafael', role: 'manager' });
    expect(run('manager')).toBe(true);
  });
});
