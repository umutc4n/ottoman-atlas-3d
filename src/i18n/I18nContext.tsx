import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { HistoricalContentLocalizer } from './HistoricalContentLocalizer';
import { LocalizationService } from './LocalizationService';
import type { LocaleCode, TextDirection, TranslationDictionary } from './types';

interface I18nContextValue {
  locale: LocaleCode;
  dir: TextDirection;
  isRtl: boolean;
  dict: TranslationDictionary;
  content: HistoricalContentLocalizer;
  service: LocalizationService;
  setLocale: (code: LocaleCode) => void;
  format: (template: string, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export const I18nProvider: React.FC<{
  service: LocalizationService;
  children: React.ReactNode;
}> = ({ service, children }) => {
  const [locale, setLocaleState] = useState<LocaleCode>(() => service.getLocale());

  useEffect(() => {
    return service.subscribe((next) => setLocaleState(next));
  }, [service]);

  const value = useMemo<I18nContextValue>(() => {
    const dict = service.getDictionary();
    return {
      locale,
      dir: dict.meta.dir,
      isRtl: dict.meta.dir === 'rtl',
      dict,
      content: service.content,
      service,
      setLocale: (code: LocaleCode) => service.setLocale(code),
      format: LocalizationService.format,
    };
  }, [locale, service]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return ctx;
}
