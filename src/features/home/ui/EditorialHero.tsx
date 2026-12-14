'use client';

import type { JSX } from 'react';
import type { EditorialFilter } from 'src/features/home/domain/editorialCategory';
import TopicFilterBar from './TopicFilterBar';

interface EditorialHeroProps {
  activeFilter: EditorialFilter;
  onSelectFilter: (filter: EditorialFilter) => void;
}

export default function EditorialHero({
  activeFilter,
  onSelectFilter,
}: EditorialHeroProps): JSX.Element {
  return (
    <section className="pt-8 pb-4 flex flex-col gap-7 border-b border-outline-variant/30">
      <div className="flex flex-col gap-4 max-w-4xl">
        <div className="flex items-center gap-2.5 text-secondary font-mono text-xs tracking-wider uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-secondary" aria-hidden="true" />
          <span>Bitácora de Ingeniería &amp; Cuaderno de Taller</span>
        </div>

        <h1 className="font-serif text-4xl md:text-5xl text-on-surface leading-tight tracking-tight font-normal">
          Explorando la intersección entre ingeniería web,{' '}
          <span className="text-primary italic font-normal">diseño sensible</span> y software
          artesanal.
        </h1>

        <p className="font-sans text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          Notas de campo, tutoriales paso a paso y proyectos independientes por un desarrollador
          full stack. Construyendo cosas útiles con paciencia, sobriedad y rigor.
        </p>
      </div>

      <TopicFilterBar activeFilter={activeFilter} onSelectFilter={onSelectFilter} />
    </section>
  );
}
