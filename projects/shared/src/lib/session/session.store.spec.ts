import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { EventBusService } from '../events/event-bus.service';
import { SessionStore } from './session.store';

describe('SessionStore', () => {
  it('ranks roles hierarchically', () => {
    const store = TestBed.inject(SessionStore);
    store.signIn({ id: '1', name: 'Ana', role: 'manager' });

    expect(store.hasRole('viewer')).toBe(true);
    expect(store.hasRole('manager')).toBe(true);
    expect(store.hasRole('admin')).toBe(false);
  });

  it('denies every role when signed out', () => {
    const store = TestBed.inject(SessionStore);
    expect(store.isAuthenticated()).toBe(false);
    expect(store.hasRole('viewer')).toBe(false);
  });

  it('broadcasts locale changes once', () => {
    const store = TestBed.inject(SessionStore);
    const events: string[] = [];
    TestBed.inject(EventBusService)
      .on$('session:locale-changed')
      .subscribe((e) => events.push(e.locale));

    store.setLocale('en');
    store.setLocale('en');

    expect(events).toEqual(['en']);
  });
});
