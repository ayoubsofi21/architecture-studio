import { useTranslation } from 'react-i18next';
import { PageHeader } from '../components/ui/PageHeader.tsx';
import { Photo } from '../components/ui/Photo.tsx';
import credits from '../data/credits.json';
import { photos } from '../data/photos.ts';
import type { PhotoId } from '../data/types.ts';
import { useSeo } from '../hooks/useSeo.ts';

/** Attribution required by the photo licences: keep this page while you use these photos. */
export default function Credits() {
  const { t } = useTranslation();
  useSeo({ title: t('credits.title'), description: t('credits.seoDescription') });
  const entries = Object.entries(credits).filter(([id]) => id in photos);

  return (
    <>
      <PageHeader title={t('credits.title')} intro={t('credits.intro')} />
      <ul className="container-page grid gap-x-10 py-16 md:grid-cols-2">
        {entries.map(([id, credit]) => (
          <li key={id} className="flex gap-5 border-b border-sand py-5">
            <Photo id={id as PhotoId} sizes="96px" className="size-24 shrink-0" />
            <div className="min-w-0 text-sm break-words" dir="ltr">
              <a href={credit.source} target="_blank" rel="noreferrer" className="font-medium underline underline-offset-4 hover:text-clay">
                {credit.title}
              </a>
              <p className="mt-1" dir="auto">
                {t('credits.by')} {credit.author}
              </p>
              <p className="mt-1 text-stone">
                <a href={credit.license_url || credit.source} target="_blank" rel="noreferrer license" className="underline underline-offset-4 hover:text-clay">
                  {credit.license}
                </a>{' '}
                · {credit.via}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
