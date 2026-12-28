import { ArrowDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { ProjectCard } from '../components/projects/ProjectCard.tsx';
import { Button } from '../components/ui/Button.tsx';
import { CallToAction } from '../components/ui/CallToAction.tsx';
import { ImageReveal, Parallax, Reveal } from '../components/ui/Motion.tsx';
import { Photo } from '../components/ui/Photo.tsx';
import { Star } from '../components/ui/Star.tsx';
import { projects } from '../data/projects.ts';
import { process, services } from '../data/services.ts';
import { useLocale } from '../hooks/useLocale.ts';
import { useSeo } from '../hooks/useSeo.ts';

/** Asymmetric editorial placement of the four featured projects. */
const layout = [
  { cell: 'md:col-span-7', ratio: 'aspect-[4/3]' },
  { cell: 'md:col-span-4 md:col-start-9 md:mt-40', ratio: 'aspect-[3/4]' },
  { cell: 'md:col-span-5 md:col-start-2', ratio: 'aspect-[4/5]' },
  { cell: 'md:col-span-5 md:col-start-8 md:mt-32', ratio: 'aspect-[4/3]' },
];
const featured = ['villa-souissi', 'riad-medina', 'appartement-agdal', 'maison-harhoura']
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project) => project !== undefined);

export default function Home() {
  const { t } = useTranslation();
  const { localize } = useLocale();
  useSeo({ title: t('home.seoTitle'), description: t('home.seoDescription') });

  return (
    <>
      <section className="relative flex min-h-svh flex-col justify-end overflow-hidden text-ivory">
        <Parallax className="absolute inset-0">
          <Photo id="hero" sizes="(max-aspect-ratio: 3/2) 200vh, 100vw" priority className="size-full" />
        </Parallax>
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-charcoal/85 via-charcoal/20 to-charcoal/45" />
        <div className="container-page relative pb-24">
          <p className="eyebrow mb-6">{t('discipline')}</p>
          <h1 className="max-w-5xl text-5xl leading-[1.02] font-light sm:text-7xl lg:text-8xl">{t('tagline')}</h1>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-ivory/40 pt-8">
            <Button to="/projects" variant="light">
              {t('home.explore')}
            </Button>
            <a href="#intro" className="eyebrow hidden min-h-11 items-center gap-3 sm:flex">
              {t('home.scroll')}
              <ArrowDown aria-hidden className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="intro" className="container-page grid gap-12 py-24 md:grid-cols-12 md:py-40">
        <Reveal className="md:col-span-7 lg:col-span-6 lg:col-start-2">
          <Star className="mb-8 size-8 text-terracotta" />
          <p className="font-serif text-3xl leading-snug font-light sm:text-4xl">{t('home.intro')}</p>
          <Link to="/studio" className="mt-8 inline-block border-b border-terracotta py-2 text-sm hover:text-clay">
            {t('home.introLink')}
          </Link>
        </Reveal>
        <ImageReveal className="ms-auto w-2/3 md:col-span-4 md:col-start-9 md:w-full">
          <Photo id="medina-door" sizes="(min-width: 768px) 33vw, 66vw" className="aspect-[3/4] w-full" />
        </ImageReveal>
      </section>

      <section aria-labelledby="featured" className="container-page pb-24 md:pb-40">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-t border-sand pt-8">
          <h2 id="featured" className="text-4xl font-light sm:text-6xl">
            {t('home.featured')}
          </h2>
          <Button to="/projects" variant="outline">
            {t('home.all')}
          </Button>
        </div>
        <div className="grid gap-16 md:grid-cols-12 md:gap-x-8 md:gap-y-24">
          {featured.map((project, index) => (
            <div key={project.slug} className={layout[index]!.cell}>
              <ProjectCard project={project} ratio={layout[index]!.ratio} />
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="services" className="bg-sand/35 py-24 md:py-40">
        <div className="container-page">
          <h2 id="services" className="mb-14 text-4xl font-light sm:text-6xl">
            {t('home.services')}
          </h2>
          <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <li key={service.id} className={index % 3 === 1 ? 'lg:translate-y-12' : ''}>
                <ImageReveal>
                  <Photo id={service.photo} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" decorative className="aspect-[4/3] w-full" />
                </ImageReveal>
                <div className="mt-5 border-t border-charcoal/25 pt-5">
                  <h3 className="text-3xl">{localize(service.title)}</h3>
                  <p className="mt-2 max-w-xs text-stone">{localize(service.text)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="process" className="container-page py-24 md:py-40">
        <h2 id="process" className="mb-14 text-4xl font-light sm:text-6xl">
          {t('home.process')}
        </h2>
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, index) => (
            <li key={step.title.en} className="border-t border-terracotta pt-6">
              <Reveal delay={index * 0.1}>
                <p className="font-serif text-6xl font-light text-terracotta">{index + 1}</p>
                <h3 className="mt-8 text-3xl">{localize(step.title)}</h3>
                <p className="mt-2 text-stone">{localize(step.text)}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <CallToAction />
    </>
  );
}
