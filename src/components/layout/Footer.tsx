import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { site } from '../../data/site.ts';
import { useLocale } from '../../hooks/useLocale.ts';

export function Footer() {
  const { t } = useTranslation();
  const { localize } = useLocale();
  const link = 'inline-block py-1.5 hover:text-clay';

  return (
    <footer className="border-t border-sand pt-20 pb-28">
      <div className="container-page grid gap-12 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="font-serif text-4xl">
            <bdi>{localize(site.name)}</bdi>
          </p>
          <p className="mt-3 font-serif text-xl text-stone italic">{t('tagline')}</p>
        </div>
        <nav aria-label={t('footer.navigation')} className="md:col-span-3">
          <p className="eyebrow mb-3 text-stone">{t('footer.navigation')}</p>
          <ul>
            {(
              [
                ['/projects', t('nav.projects')],
                ['/studio', t('nav.studio')],
                ['/contact', t('nav.contact')],
                ['/credits', t('common.credits')],
              ] as const
            ).map(([to, label]) => (
              <li key={to}>
                <Link to={to} className={link}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="eyebrow mb-3 text-stone">{t('footer.contact')}</p>
          <p className="py-1.5">
            <bdi dir="ltr">{site.phone}</bdi>
          </p>
          <a href={`mailto:${site.email}`} className={`${link} break-all`}>
            {site.email}
          </a>
          <p className="py-1.5">{t('contact.cityName')}</p>
        </div>
      </div>
      <div className="container-page mt-16 flex flex-col gap-2 text-sm text-stone">
        <p>{t('common.illustrative')}</p>
        <p>
          © {new Date().getFullYear()} <bdi>{localize(site.name)}</bdi>. {t('footer.rights')}
        </p>
      </div>
    </footer>
  );
}
