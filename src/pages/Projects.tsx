import * as m from 'motion/react-m';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router';
import { ProjectCard } from '../components/projects/ProjectCard.tsx';
import { CallToAction } from '../components/ui/CallToAction.tsx';
import { PageHeader } from '../components/ui/PageHeader.tsx';
import { categories, projects } from '../data/projects.ts';
import type { Category } from '../data/types.ts';
import { useSeo } from '../hooks/useSeo.ts';

type Filter = Category | 'all';
const filters: Filter[] = ['all', ...categories];

export default function Projects() {
  const { t } = useTranslation();
  useSeo({ title: t('projects.seoTitle'), description: t('projects.seoDescription') });

  // The filter lives in the URL, so it can be shared and survives "back".
  const [params, setParams] = useSearchParams();
  const filter: Filter = categories.find((category) => category === params.get('type')) ?? 'all';
  const visible = filter === 'all' ? projects : projects.filter((project) => project.category === filter);

  return (
    <>
      <PageHeader title={t('projects.title')} intro={t('projects.intro')} />
      <section className="container-page py-12 md:py-20">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label={t('projects.filter')} className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setParams(item === 'all' ? {} : { type: item }, { replace: true, preventScrollReset: true })}
                className="min-h-11 border border-sand px-5 text-sm transition-colors hover:border-charcoal aria-pressed:border-charcoal aria-pressed:bg-charcoal aria-pressed:text-ivory"
              >
                {t(`categories.${item}`)}
              </button>
            ))}
          </div>
          <p role="status" className="text-sm text-stone">
            {t('projects.count', { count: visible.length })}
          </p>
        </div>
        <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {visible.map((project, index) => (
            <m.li key={project.slug} className={index % 2 ? 'md:mt-28' : ''} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
              <ProjectCard project={project} as="h2" priority={index === 0} />
            </m.li>
          ))}
        </ul>
      </section>
      <CallToAction />
    </>
  );
}
