import { useTranslation } from 'react-i18next';
import { Button } from '../components/ui/Button.tsx';
import { Star } from '../components/ui/Star.tsx';
import { useSeo } from '../hooks/useSeo.ts';

export default function NotFound() {
  const { t } = useTranslation();
  useSeo({ title: t('notFound.seoTitle'), description: t('notFound.text'), noIndex: true });

  return (
    <section className="zellige-lines grid min-h-dvh place-items-center">
      <div className="container-page flex flex-col items-center py-32 text-center">
        <Star className="size-10 text-terracotta" />
        <p aria-hidden className="mt-4 font-serif text-9xl font-light text-terracotta">
          404
        </p>
        <h1 className="mt-4 text-4xl font-light sm:text-5xl">{t('notFound.title')}</h1>
        <p className="mt-4 text-stone">{t('notFound.text')}</p>
        <Button to="/" className="mt-10">
          {t('notFound.home')}
        </Button>
      </div>
    </section>
  );
}
