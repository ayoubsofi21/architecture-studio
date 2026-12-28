import { useTranslation } from 'react-i18next';
import { CallToAction } from '../components/ui/CallToAction.tsx';
import { ImageReveal, Parallax, Reveal } from '../components/ui/Motion.tsx';
import { PageHeader } from '../components/ui/PageHeader.tsx';
import { Photo } from '../components/ui/Photo.tsx';
import { approach } from '../data/studio.ts';
import { useLocale } from '../hooks/useLocale.ts';
import { useSeo } from '../hooks/useSeo.ts';

export default function Studio() {
  const { t } = useTranslation();
  const { localize } = useLocale();
  useSeo({ title: t('studio.seoTitle'), description: t('studio.seoDescription') });

  return (
    <>
      <PageHeader title={t('studio.title')} intro={t('studio.intro')} />
      <Parallax className="h-[55svh] md:h-[75svh]">
        <Photo id="oudayas" sizes="(max-aspect-ratio: 4/3) 130vh, 100vw" priority className="size-full" />
      </Parallax>

      <Reveal className="container-page py-24 md:py-40">
        <p className="mx-auto max-w-4xl text-center font-serif text-3xl leading-snug font-light sm:text-5xl">{t('studio.statement')}</p>
      </Reveal>

      <section aria-labelledby="approach" className="container-page pb-24 md:pb-40">
        <h2 id="approach" className="mb-16 border-t border-sand pt-8 text-4xl font-light sm:text-6xl">
          {t('studio.approach')}
        </h2>
        <div className="space-y-24 md:space-y-40">
          {approach.map((item, index) => (
            <div key={item.title.en} className="grid items-center gap-8 md:grid-cols-12">
              <ImageReveal className={index % 2 ? 'md:order-2 md:col-span-6 md:col-start-7' : 'md:col-span-6'}>
                <Photo id={item.photo} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/5] w-full" />
              </ImageReveal>
              <Reveal className={index % 2 ? 'md:col-span-4 md:col-start-2' : 'md:col-span-4 md:col-start-8'}>
                <p className="font-serif text-5xl font-light text-terracotta">0{index + 1}</p>
                <h3 className="mt-4 text-3xl sm:text-4xl">{localize(item.title)}</h3>
                <p className="mt-4 text-lg text-stone">{localize(item.text)}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>
      <CallToAction />
    </>
  );
}
