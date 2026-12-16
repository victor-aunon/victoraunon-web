'use client';

import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import type { JSX } from 'react';
import { useI18n } from 'src/i18n/I18nProvider';
import type { FeaturedProject, ProjectActionLink } from '../domain/projectsTypes';
import ProjectMetricsGrid from './ProjectMetricsGrid';
import ProjectVisualPanel from './ProjectVisualPanel';

interface FeaturedProjectCardProps {
  readonly project: FeaturedProject;
}

function getActionToneClass(variant: ProjectActionLink['variant']): string {
  if (variant === 'primary') {
    return 'text-primary hover:text-primary-fixed';
  }
  if (variant === 'secondary') {
    return 'text-on-surface-variant hover:text-on-surface';
  }
  return 'text-outline hover:text-on-surface-variant';
}

function renderActionLink(action: ProjectActionLink): JSX.Element {
  const baseClass = `inline-flex items-center gap-1.5 font-sans text-sm font-medium transition-colors ${getActionToneClass(action.variant)}`;
  const icon = action.external ? (
    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
  ) : (
    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
  );

  if (action.external) {
    return (
      <a
        key={action.label}
        href={action.href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClass}
      >
        <span>{action.label}</span>
        {icon}
      </a>
    );
  }

  return (
    <Link key={action.label} href={action.href} className={baseClass}>
      <span>{action.label}</span>
      {icon}
    </Link>
  );
}

export default function FeaturedProjectCard({ project }: FeaturedProjectCardProps): JSX.Element {
  const { locale } = useI18n();
  const isEn = locale === 'en';
  const disciplineBadgeClass =
    project.disciplineTone === 'primary'
      ? 'bg-primary-container/20 text-primary'
      : 'bg-secondary-container/40 text-on-secondary-container';

  const statusTextClass = project.status.tone === 'primary' ? 'text-primary' : 'text-secondary';
  const statusDotClass = project.status.tone === 'primary' ? 'bg-primary' : 'bg-secondary';

  return (
    <article className="atelier-hover-shell">
      <div className="atelier-hover-surface bg-surface-container-low hover:bg-surface-container border border-outline-variant/30 hover:border-primary/30 rounded-xl p-6 lg:p-10 shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span
                  className={`px-2.5 py-0.5 rounded uppercase tracking-wider ${disciplineBadgeClass}`}
                >
                  {project.disciplineLabel}
                </span>
                <span className="text-outline">{project.stackLabel}</span>
                <span className="text-outline">{project.period}</span>
                <span className={`inline-flex items-center gap-1.5 ${statusTextClass}`}>
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${statusDotClass}`}
                    aria-hidden="true"
                  />
                  <span>{project.status.label}</span>
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl text-on-surface font-normal leading-tight">
                {project.title}
              </h2>

              <div className="space-y-4">
                <div className="bg-surface-container-lowest p-4 rounded-lg border border-outline-variant/20">
                  <span className="font-mono text-xs text-primary uppercase tracking-wider block mb-1.5">
                    {isEn ? 'Engineering challenge' : 'Desafío de ingeniería'}
                  </span>
                  <p className="font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {project.engineeringChallenge}
                  </p>
                </div>

                <div className="bg-surface-container-lowest p-4 rounded-lg border border-outline-variant/20">
                  <span className="font-mono text-xs text-secondary uppercase tracking-wider block mb-1.5">
                    {isEn ? 'Architectural solution' : 'Solución arquitectónica'}
                  </span>
                  <p className="font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {project.architecturalSolution}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              {project.actions.map((action) => renderActionLink(action))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <ProjectVisualPanel visual={project.visual} />
            <ProjectMetricsGrid metrics={project.metrics} />
          </div>
        </div>
      </div>
    </article>
  );
}
