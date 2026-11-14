import { Pipe, PipeTransform } from '@angular/core';
import { Locale } from '../contracts/domain';

const CURRENCY: Record<Locale, string> = { 'pt-BR': 'BRL', en: 'USD' };

/**
 * Intl-based on purpose: Angular's own locale data lives in secondary entry
 * points that are not part of the federation import map.
 */
export function formatMoney(value: number, locale: Locale, fractionDigits = 2): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: CURRENCY[locale],
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

export function formatDate(
  value: number,
  locale: Locale,
  withTime = false,
  dayMonth = false,
): string {
  const options: Intl.DateTimeFormatOptions = dayMonth
    ? { day: '2-digit', month: '2-digit' }
    : { dateStyle: 'short', ...(withTime ? { timeStyle: 'short' as const } : {}) };
  return new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' }).format(value);
}

@Pipe({ name: 'mfMoney' })
export class MoneyPipe implements PipeTransform {
  transform(value: number, locale: Locale, fractionDigits = 2): string {
    return formatMoney(value, locale, fractionDigits);
  }
}

@Pipe({ name: 'mfDate' })
export class DatePipe implements PipeTransform {
  transform(value: number, locale: Locale, withTime = false, dayMonth = false): string {
    return formatDate(value, locale, withTime, dayMonth);
  }
}
