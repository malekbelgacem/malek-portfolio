import { useState } from 'react';
import { FaGithub } from 'react-icons/fa6';
import { LuArrowUpRight, LuCheck, LuExternalLink, LuStar } from 'react-icons/lu';
import { projects, type ProjectData } from '../data/portfolio';
import { profile } from '../data/profile';
import { useLanguage } from '../i18n/LanguageContext';
import type { ProjectFilter } from '../i18n/types';
import { cn } from '../lib/cn';
import { ProjectVisual } from './ProjectVisual';
import { ButtonLink } from './ui/Button';
import { Reveal } from './ui/Reveal';
import { Section } from './ui/Section';
import { TechChip } from './ui/TechChip';

const filters: ProjectFilter[] = ['all', 'backend', 'ai', 'web', 'embedded'];

function ProjectCard({ project }: { project: ProjectData }) {
  const { t } = useLanguage();
  const text = t.projects.items[project.id];
  const featured = Boolean(project.featured);

  return (
    <article
      className={cn(
        'card card-hover group flex h-full flex-col overflow-hidden',
        featured && 'lg:grid lg:grid-cols-[0.9fr_1.1fr]',
      )}
    >
      <div className="relative">
        <ProjectVisual project={project} large={featured} />
        {featured && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-blush-700 shadow-sm">
            <LuStar aria-hidden="true" className="size-3.5 fill-blush-500 text-blush-500" />
            {t.projects.featured}
          </span>
        )}
      </div>

      <div className={cn('flex flex-1 flex-col p-6', featured && 'sm:p-8')}>
        <p className="text-xs font-semibold text-blush-700">{text.context}</p>
        <h3 className={cn('mt-2 font-extrabold', featured ? 'text-2xl' : 'text-xl')}>{text.name}</h3>
        {text.status && (
          <p className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-100">
            <LuCheck aria-hidden="true" className="size-3.5" />
            {text.status}
          </p>
        )}
        <p className="mt-4 text-[15px] leading-relaxed text-ink-500">{text.description}</p>

        <h4 className="mt-5 text-sm font-bold text-ink-900">{t.projects.highlightsLabel}</h4>
        <ul className="mt-2 space-y-2">
          {text.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-ink-700">
              <span aria-hidden="true" className="mt-[7px] size-1.5 shrink-0 rounded-full bg-blush-500" />
              {h}
            </li>
          ))}
        </ul>

        <h4 className="sr-only">{t.projects.techLabel}</h4>
        <ul className="mt-6 flex flex-wrap gap-2 pt-1">
          {project.tech.map((name) => (
            <TechChip key={name} name={name} />
          ))}
        </ul>

        {(project.repo || project.demo) && (
          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            {project.repo && (
              <ButtonLink href={project.repo} external size="sm" variant="outline" icon={<FaGithub aria-hidden="true" />}>
                {t.projects.repo}
              </ButtonLink>
            )}
            {project.demo && (
              <ButtonLink href={project.demo} external size="sm" icon={<LuExternalLink aria-hidden="true" />}>
                {t.projects.demo}
              </ButtonLink>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const visible = projects.filter((p) => filter === 'all' || p.tags.includes(filter));
  const isWide = (p: ProjectData) => Boolean(p.featured) && filter === 'all';
  // Grid cells taken by the cards, so the GitHub card can fill the last row nicely.
  const usedCells = visible.reduce((n, p) => n + (isWide(p) ? 2 : 1), 0);

  return (
    <Section id="projects" title={t.projects.title} subtitle={t.projects.subtitle}>
      <Reveal>
        <div role="group" aria-label={t.projects.filterLabel} className="mb-8 flex flex-wrap gap-2">
          {filters.map((f) => {
            const count = f === 'all' ? projects.length : projects.filter((p) => p.tags.includes(f)).length;
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className={cn(
                  'inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition duration-200',
                  active
                    ? 'bg-ink-900 text-white shadow-soft'
                    : 'border border-blush-100 bg-white text-ink-700 hover:border-blush-300 hover:text-ink-900',
                )}
              >
                {t.projects.filters[f]}
                <span
                  className={cn(
                    'rounded-full px-1.5 text-[11px] font-bold',
                    active ? 'bg-white/20 text-white' : 'bg-blush-100 text-blush-700',
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <ul className="grid gap-6 md:grid-cols-2" aria-live="polite">
        {visible.map((project, i) => (
          <li key={project.id} className={cn(isWide(project) && 'md:col-span-2')}>
            <Reveal delay={(i % 2) * 90} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          </li>
        ))}

        <li className={cn(usedCells % 2 === 0 && 'md:col-span-2')}>
          <Reveal className="h-full">
            <div className={cn('flex h-full flex-col items-start justify-center gap-4 rounded-3xl border border-dashed border-blush-300 bg-blush-50/70 p-8', usedCells % 2 === 0 && 'md:flex-row md:items-center')}>
              <span className="grid size-12 place-items-center rounded-2xl bg-white text-ink-900 shadow-sm">
                <FaGithub aria-hidden="true" className="size-6" />
              </span>
              <div className="md:flex-1">
                <h3 className="text-xl font-extrabold">{t.projects.moreTitle}</h3>
                <p className="mt-1 text-ink-500">{t.projects.moreText}</p>
              </div>
              <ButtonLink
                href={profile.github}
                external
                variant="outline"
                size="sm"
                iconRight={<LuArrowUpRight aria-hidden="true" className="size-4" />}
              >
                {t.projects.moreButton}
              </ButtonLink>
            </div>
          </Reveal>
        </li>
      </ul>
    </Section>
  );
}
