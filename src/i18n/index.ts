import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import type { Lang } from '../data/types.ts';
import ar from './locales/ar.ts';
import en from './locales/en.ts';
import fr, { type Messages } from './locales/fr.ts';

declare module 'i18next' {
  interface CustomTypeOptions {
    resources: { translation: Messages };
  }
}

export const languages: { code: Lang; label: string; name: string }[] = [
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'ar', label: 'ع', name: 'العربية' },
  { code: 'en', label: 'EN', name: 'English' },
];

const isLang = (value: unknown): value is Lang => value === 'fr' || value === 'ar' || value === 'en';

function initialLanguage(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (isLang(fromUrl)) return fromUrl;
  try {
    const stored = localStorage.getItem('lang');
    if (isLang(stored)) return stored;
  } catch {
    // Storage can be blocked: fall back to French.
  }
  return 'fr';
}

function applyLanguage(lang: string) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  try {
    localStorage.setItem('lang', lang);
  } catch {
    // Preference is simply not remembered.
  }
}

i18n.on('languageChanged', applyLanguage);

void i18n.use(initReactI18next).init({
  resources: { fr: { translation: fr }, ar: { translation: ar }, en: { translation: en } },
  lng: initialLanguage(),
  fallbackLng: 'fr',
  interpolation: { escapeValue: false },
});

export default i18n;
