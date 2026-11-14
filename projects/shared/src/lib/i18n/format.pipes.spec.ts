import { describe, expect, it } from 'vitest';
import { formatDate, formatMoney } from './format.pipes';

const normalize = (text: string) => text.replaceAll(String.fromCharCode(0xa0), ' ');

describe('format helpers', () => {
  it('formats money per locale', () => {
    expect(normalize(formatMoney(1234.5, 'pt-BR'))).toBe('R$ 1.234,50');
    expect(formatMoney(1234.5, 'en')).toBe('$1,234.50');
    expect(formatMoney(1234.5, 'en', 0)).toBe('$1,235');
  });

  it('formats dates in UTC per locale', () => {
    const ts = Date.UTC(2026, 10, 5, 12);
    expect(formatDate(ts, 'pt-BR')).toBe('05/11/2026');
    expect(formatDate(ts, 'en')).toBe('11/5/26');
    expect(formatDate(ts, 'pt-BR', false, true)).toBe('05/11');
  });
});
