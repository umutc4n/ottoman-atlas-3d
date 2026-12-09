import { HistoricalContentLocalizer } from './HistoricalContentLocalizer';
import { ar } from './locales/ar';
import { en } from './locales/en';
import { fr } from './locales/fr';
import { ru } from './locales/ru';
import { tr } from './locales/tr';
import type { LocaleCode, LocaleMeta, TextDirection, TranslationDictionary } from './types';

const STORAGE_KEY = 'ottoman_atlas_3d_locale_v1';

const DICTIONARIES: Record<LocaleCode, TranslationDictionary> = {
  tr,
  en,
  ar,
  fr,
  ru,
};

export const SUPPORTED_LOCALES: readonly LocaleMeta[] = [
  tr.meta,
  en.meta,
  ar.meta,
  fr.meta,
  ru.meta,
] as const;

type LocaleListener = (locale: LocaleCode) => void;

/**
 * Modular OOP Localization Service managing:
 * - Active locale state & localStorage persistence
 * - Document <html lang="..." dir="ltr|rtl"> synchronization
 * - Template parameter interpolation ("{year}", "{count}", etc.)
 * - Pub/sub notification for both React components and Three.js engine layers
 */
export class LocalizationService {
  public readonly content = new HistoricalContentLocalizer();
  private locale: LocaleCode;
  private readonly listeners = new Set<LocaleListener>();

  constructor(initialLocale?: LocaleCode) {
    this.locale = initialLocale ?? this.loadInitialLocale();
    this.applyDocumentAttributes();
  }

  private loadInitialLocale(): LocaleCode {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY) as LocaleCode | null;
      if (stored && stored in DICTIONARIES) {
        return stored;
      }
    } catch {
      // Ignore storage access failures
    }
    return 'tr';
  }

  private applyDocumentAttributes(): void {
    if (typeof document === 'undefined') return;
    const dict = this.getDictionary();
    document.documentElement.lang = dict.meta.code;
    document.documentElement.dir = dict.meta.dir;
    document.title = dict.documentTitle;
  }

  public getLocale(): LocaleCode {
    return this.locale;
  }

  public getDirection(): TextDirection {
    return DICTIONARIES[this.locale].meta.dir;
  }

  public isRtl(): boolean {
    return this.getDirection() === 'rtl';
  }

  public getDictionary(): TranslationDictionary {
    return DICTIONARIES[this.locale];
  }

  public setLocale(next: LocaleCode): void {
    if (!(next in DICTIONARIES) || next === this.locale) return;
    this.locale = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage quota errors
    }
    this.applyDocumentAttributes();
    for (const listener of this.listeners) {
      listener(next);
    }
  }

  public subscribe(listener: LocaleListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public static format(
    template: string,
    params?: Record<string, string | number>
  ): string {
    if (!params) return template;
    return template.replace(/\{(\w+)\}/g, (_, key: string) =>
      key in params ? String(params[key]) : `{${key}}`
    );
  }
}
