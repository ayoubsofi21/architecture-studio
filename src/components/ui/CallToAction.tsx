import { useTranslation } from 'react-i18next';
import { Button } from './Button.tsx';
import { Reveal } from './Motion.tsx';
import { Star } from './Star.tsx';

export function CallToAction() {
  const { t } = useTranslation();
  return (
    <section className="zellige-lines bg-charcoal py-24 text-ivory md:py-40">
      <Reveal className="container-page flex flex-col items-center text-center">
        <Star className="mb-8 size-8 text-terracotta" />
        <h2 className="max-w-4xl text-4xl font-light sm:text-6xl lg:text-7xl">{t('cta.title')}</h2>
        <p className="mt-6 max-w-lg text-sand">{t('cta.text')}</p>
        <Button to="/contact" variant="light" className="mt-10">
          {t('cta.button')}
        </Button>
      </Reveal>
    </section>
  );
}
