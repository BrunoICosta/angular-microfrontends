import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { SessionStore } from '../session/session.store';
import { I18nService } from './i18n.service';

describe('I18nService', () => {
  it('translates by active locale with interpolation and key fallback', () => {
    const i18n = TestBed.inject(I18nService);
    const session = TestBed.inject(SessionStore);
    i18n.register('demo', {
      'pt-BR': { 'demo.hello': 'Olá, {name}' },
      en: { 'demo.hello': 'Hello, {name}' },
    });

    expect(i18n.t('demo.hello', { name: 'Ana' })).toBe('Olá, Ana');
    session.setLocale('en');
    expect(i18n.t('demo.hello', { name: 'Ana' })).toBe('Hello, Ana');
    expect(i18n.t('demo.missing')).toBe('demo.missing');
  });
});
