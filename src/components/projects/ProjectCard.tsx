import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import type { Project } from '../../data/types.ts';
import { useLocale } from '../../hooks/useLocale.ts';
import { ImageReveal } from '../ui/Motion.tsx';
import { Photo } from '../ui/Photo.tsx';

interface Props {
  project: Project;
  as?: 'h2' | 'h3';
  /** Tailwind aspect class of the picture. */
  ratio?: string;
  priority?: boolean;
  sizes?: string;
}

export function ProjectCard({ project, as: Heading = 'h3', ratio = 'aspect-[4/5]', priority = false, sizes = '(min-width: 768px) 50vw, 100vw' }: Props) {
  const { t } = useTranslation();
  const { localize } = useLocale();

  return (
    <article className="group relative">
      <ImageReveal className="relative">
        <Photo id={project.cover} sizes={sizes} priority={priority} className={`w-full transition-transform duration-1000 group-hover:scale-105 ${ratio}`} />
      </ImageReveal>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <Heading className="text-3xl font-normal">
            {/* The pseudo-element makes the whole card clickable. */}
            <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0 group-hover:text-clay">
              {localize(project.title)}
            </Link>
          </Heading>
          <p className="mt-1 text-sm text-stone">{localize(project.district)}</p>
        </div>
        <span className="eyebrow mt-2 border border-terracotta px-2.5 py-1 text-clay">{t('common.concept')}</span>
      </div>
    </article>
  );
}
