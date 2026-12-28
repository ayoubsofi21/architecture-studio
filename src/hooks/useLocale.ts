import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import type { Lang, Localized } from '../data/types.ts';

/** Current language plus helpers for content coming from the data files. */
export function useLocale() {
  const { i18n } = useTranslation();
  const lang = i18n.language as Lang;
  const localize = useCallback((value: Localized) => value[lang], [lang]);
  /** Western digits in every language, as commonly used in Morocco. */
  const formatNumber = useCallback(
    (value: number) => new Intl.NumberFormat(lang === 'ar' ? 'ar-MA' : lang).format(value),
    [lang],
  );
  return { lang, isRtl: lang === 'ar', localize, formatNumber };
}
