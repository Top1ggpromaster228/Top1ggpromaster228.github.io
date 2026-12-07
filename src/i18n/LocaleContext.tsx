import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { readStorageString, writeStorageString } from '../utils/storage';
import type { Locale, LocalizedText } from '../types/restaurant';
import { translations, type Translations } from './translations';

const LOCALE_STORAGE_KEY = 'terra_bistro_locale';

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: Translations;
  pick: (text: LocalizedText) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readSavedLocale(): Locale {
  const saved = readStorageString(LOCALE_STORAGE_KEY);
  return saved === 'en' || saved === 'kk' ? saved : 'ru';
}

function updateDocumentMeta(locale: Locale) {
  const t = translations[locale];
  document.documentElement.lang = locale;
  document.title = t.meta.title;

  const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  description?.setAttribute('content', t.meta.description);

  const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
  ogTitle?.setAttribute('content', t.meta.title);

  const ogDescription = document.querySelector<HTMLMetaElement>(
    'meta[property="og:description"]',
  );
  ogDescription?.setAttribute('content', t.meta.description);

  const ogLocale = document.querySelector<HTMLMetaElement>('meta[property="og:locale"]');
  ogLocale?.setAttribute(
    'content',
    locale === 'ru' ? 'ru_RU' : locale === 'kk' ? 'kk_KZ' : 'en_US',
  );
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readSavedLocale);

  useEffect(() => {
    writeStorageString(LOCALE_STORAGE_KEY, locale);
    updateDocumentMeta(locale);
  }, [locale]);

  const setLocale = (next: Locale) => setLocaleState(next);
  const toggleLocale = () =>
    setLocaleState((prev) => (prev === 'ru' ? 'en' : prev === 'en' ? 'kk' : 'ru'));
  const pick = (text: LocalizedText) => text[locale] ?? text.ru;

  return (
    <LocaleContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        t: translations[locale],
        pick,
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error('useLocale must be used inside LocaleProvider');
  }
  return ctx;
}
