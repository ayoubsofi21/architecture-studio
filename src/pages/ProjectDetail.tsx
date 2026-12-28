import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router';
import { Lightbox } from '../components/projects/Lightbox.tsx';
import { CallToAction } from '../components/ui/CallToAction.tsx';
import { ImageReveal } from '../components/ui/Motion.tsx';
import { Photo } from '../components/ui/Photo.tsx';
import { alts } from '../data/photos.ts';
import { projects } from '../data/projects.ts';
import type { Project } from '../data/types.ts';
import { useLocale } from '../hooks/useLocale.ts';
import { useSeo } from '../hooks/useSeo.ts';
import NotFound from './NotFound.tsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];
  if (!project) return <NotFound />;
  return <ProjectView key={project.slug} project={project} next={projects[(index + 1) % projects.length]!} />;
}

/** Repeating rhythm of the gallery: wide, then two offset columns. */
const gallery = [
  { cell: 'md:col-span-12', ratio: 'aspect-[4/3] md:aspect-[16/9]', sizes: '100vw' },
  { cell: 'md:col-span-7', ratio: 'aspect-[4/3]', sizes: '(min-width: 768px) 58vw, 100vw' },
  { cell: 'md:col-span-4 md:col-start-9 md:mt-24', ratio: 'aspect-[3/4]', sizes: '(min-width: 768px) 33vw, 100vw' },
  { cell: 'md:col-span-8 md:col-start-3', ratio: 'aspect-[4/3]', sizes: '(min-width: 768px) 66vw, 100vw' },
];

function ProjectView({ project, next }: { project: Project; next: Project }) {
  const { t } = useTranslation();
  const { localize, formatNumber } = useLocale();
  const [viewer, setViewer] = useState<number | null>(null);
  useSeo({ title: `${localize(project.title)} (${t('common.concept')})`, description: localize(project.summary) });

  const facts = [
    [t('project.district'), localize(project.district)],
    [t('project.type'), t(`categories.${project.category}`)],
    [t('project.surface'), `${formatNumber(project.surface)} ${t('project.squareMetres')}`],
    [t('project.scope'), localize(project.scope)],
  ] as const;

  return (
    <article>
      <header className="container-page pt-32 md:pt-44">
        <Link to="/projects" className="mb-10 inline-flex min-h-11 items-center gap-2 text-sm text-stone hover:text-clay">
          <ArrowLeft aria-hidden className="size-4 rtl:-scale-x-100" />
          {t('project.back')}
        </Link>
        <p className="eyebrow mb-4 text-clay">{t('common.concept')}</p>
        <h1 className="text-5xl font-light sm:text-7xl lg:text-8xl">{localize(project.title)}</h1>
        <p className="mt-6 max-w-2xl font-serif text-2xl text-stone italic">{localize(project.summary)}</p>
      </header>

      <section className="container-page grid gap-12 py-16 md:py-24 lg:grid-cols-12">
        <dl className="grid grid-cols-2 content-start gap-x-6 lg:col-span-4 lg:grid-cols-1">
          {facts.map(([label, value]) => (
            <div key={label} className="border-t border-sand py-4">
              <dt className="eyebrow text-stone">{label}</dt>
              <dd className="mt-2">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="space-y-6 text-lg leading-relaxed lg:col-span-6 lg:col-start-6">
          {project.description.map((paragraph) => (
            <p key={paragraph.en}>{localize(paragraph)}</p>
          ))}
          <p className="border-s-2 border-terracotta ps-4 text-sm text-stone">{t('project.disclaimer')}</p>
        </div>
      </section>

      <section aria-label={t('project.gallery')} className="container-page pb-24 md:pb-40">
        <ul className="grid gap-6 md:grid-cols-12 md:gap-8">
          {project.gallery.map((id, position) => {
            const slot = gallery[position % gallery.length]!;
            return (
              <li key={id} className={slot.cell}>
                <ImageReveal>
                  <button
                    type="button"
                    onClick={() => setViewer(position)}
                    aria-label={t('project.enlarge', { alt: localize(alts[id]) })}
                    className="group relative block w-full cursor-zoom-in overflow-hidden focus-visible:-outline-offset-4"
                  >
                    <Photo id={id} sizes={slot.sizes} priority={position === 0} decorative className={`w-full ${slot.ratio}`} />
                    <span className="absolute end-3 bottom-3 grid size-11 place-items-center bg-charcoal/80 text-ivory group-hover:bg-clay">
                      <Maximize2 aria-hidden className="size-4" />
                    </span>
                  </button>
                </ImageReveal>
              </li>
            );
          })}
        </ul>
      </section>

      <nav aria-label={t('project.next')} className="border-t border-sand">
        <Link to={`/projects/${next.slug}`} className="group container-page grid items-center gap-8 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <span className="eyebrow text-clay">{t('project.next')}</span>
            <span className="mt-4 flex items-center gap-5 font-serif text-4xl font-light group-hover:text-clay md:text-6xl">
              {localize(next.title)}
              <ArrowRight aria-hidden className="size-8 shrink-0 rtl:-scale-x-100" />
            </span>
          </div>
          <div className="overflow-hidden md:col-span-4 md:col-start-9">
            <Photo id={next.cover} sizes="(min-width: 768px) 33vw, 100vw" decorative className="aspect-[4/3] w-full transition-transform duration-1000 group-hover:scale-105" />
          </div>
        </Link>
      </nav>

      <CallToAction />

      {viewer !== null && <Lightbox images={project.gallery} index={viewer} onIndexChange={setViewer} onClose={() => setViewer(null)} />}
    </article>
  );
}
