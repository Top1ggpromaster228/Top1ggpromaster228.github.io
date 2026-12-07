import type { Locale } from '../types/restaurant';

/** Maps the app locale to a BCP 47 tag understood by Intl. */
export function toIntlLocale(locale: Locale): string {
  switch (locale) {
    case 'ru':
      return 'ru-RU';
    case 'kk':
      return 'kk-KZ';
    default:
      return 'en-US';
  }
}
