import { useTranslation } from 'react-i18next';
import { languages } from '../../i18n/index.ts';
import { useLocale } from '../../hooks/useLocale.ts';

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const { lang } = useLocale();

  return (
    <div role="group" aria-label={t('common.language')} className="flex">
      {languages.map((language) => (
        <button
          key={language.code}
          type="button"
          lang={language.code}
          aria-label={`${language.label} — ${language.name}`}
          aria-pressed={lang === language.code}
          onClick={() => void i18n.changeLanguage(language.code)}
          className="min-h-11 min-w-7 sm:min-w-8 border-b border-transparent text-xs font-medium opacity-70 transition-opacity hover:opacity-100 aria-pressed:opacity-100 aria-pressed:[&>span]:border-b"
        >
          <span className="border-current pb-1">{language.label}</span>
        </button>
      ))}
    </div>
  );
}
