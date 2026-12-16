'use client';

import { RotateCcw } from 'lucide-react';
import Link from 'next/link';
import type { JSX } from 'react';
import { useI18n } from 'src/i18n/I18nProvider';
import type { FeaturedProject, ProjectFilterId } from '../domain/projectsTypes';
import FeaturedProjectCard from './FeaturedProjectCard';

interface FeaturedProjectsSectionProps {
  readonly projects: readonly FeaturedProject[];
  readonly activeFilter: ProjectFilterId;
  readonly onResetFilter: () => void;
}

function getEmptyStateCopy(filter: ProjectFilterId): string {
  if (filter === 'open-source') {
    return 'Los artefactos de código abierto están publicados abajo en El Taller de Pruebas. Puedes explorarlos o volver al índice completo.';
  }
  if (filter === 'consulting') {
    return 'Los proyectos de consultoría y encargo se ejecutan bajo acuerdo NDA. Consulta los modelos de trabajo en Servicios o vuelve a todos los artefactos.';
  }
  return 'No hay casos de estudio destacados en esta categoría por ahora.';
}

export default function FeaturedProjectsSection({
  projects,
  activeFilter,
  onResetFilter,
}: FeaturedProjectsSectionProps): JSX.Element {
  const { locale, pathFor } = useI18n();
  const isEn = locale === 'en';
  if (projects.length === 0) {
    return (
      <section
        aria-label={isEn ? 'Featured case studies' : 'Casos de estudio destacados'}
        className="atelier-catalog-vt py-12"
      >
        <div className="bg-surface-container-low border border-outline-variant/30 rounded-xl p-8 sm:p-10 text-center flex flex-col items-center gap-5">
          <span className="font-mono text-xs uppercase tracking-widest text-outline">
            {isEn
              ? 'No public featured cases in this filter'
              : 'Filtro sin casos destacados públicos'}
          </span>
          <p className="font-sans text-base text-on-surface-variant max-w-xl leading-relaxed">
            {getEmptyStateCopy(activeFilter)}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onResetFilter}
              className="atelier-pressable inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary font-sans text-sm font-medium transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{isEn ? 'View all artifacts' : 'Ver todos los artefactos'}</span>
            </button>
            {activeFilter === 'consulting' ? (
              <Link
                href={pathFor('services')}
                className="atelier-pressable inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-high border border-outline-variant/40 text-on-surface hover:border-primary/40 font-sans text-sm font-medium transition-colors"
              >
                {isEn ? 'Go to Services & Rates' : 'Ir a Servicios y Tarifas'}
              </Link>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Casos de estudio destacados"
      className="atelier-catalog-vt py-12 flex flex-col gap-10"
    >
      {projects.map((project) => (
        <FeaturedProjectCard key={project.id} project={project} />
      ))}
    </section>
  );
}
