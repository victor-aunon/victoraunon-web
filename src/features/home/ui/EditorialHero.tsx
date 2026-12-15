'use client';

import { useRef, type JSX } from 'react';
import type { EditorialFilter } from 'src/features/home/domain/editorialCategory';
import HeroDraftingCanvas from './HeroDraftingCanvas';
import TopicFilterBar from './TopicFilterBar';

interface EditorialHeroProps {
  activeFilter: EditorialFilter;
  onSelectFilter: (filter: EditorialFilter) => void;
}

export default function EditorialHero({
  activeFilter,
  onSelectFilter,
}: EditorialHeroProps): JSX.Element {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section ref={heroRef} className="relative overflow-hidden pt-8 pb-4 flex flex-col gap-7">
      <HeroDraftingCanvas containerRef={heroRef} />

      <div className="relative z-10 flex flex-col gap-4 max-w-4xl">
        <div className="flex items-center gap-2.5 text-secondary font-mono text-xs tracking-wider uppercase">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-secondary/50 opacity-75 animate-ping motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
          </span>
          <span>Bitácora de Ingeniería &amp; Cuaderno de Taller</span>
        </div>

        <h1 className="font-serif text-4xl md:text-5xl text-on-surface leading-tight tracking-tight font-normal">
          Explorando la intersección entre ingeniería web,{' '}
          <span className="atelier-editorial-focus text-primary italic font-normal">
            diseño sensible
          </span>{' '}
          y software artesanal.
        </h1>

        <p className="font-sans text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          Notas de campo, tutoriales paso a paso y proyectos independientes por un desarrollador
          full stack. Construyendo cosas útiles con paciencia, sobriedad y rigor.
        </p>
      </div>

      <div className="relative z-10">
        <TopicFilterBar activeFilter={activeFilter} onSelectFilter={onSelectFilter} />
      </div>

      <span
        aria-hidden="true"
        className="atelier-rule-draw absolute inset-x-0 bottom-0 h-px bg-outline-variant/40"
      />
    </section>
  );
}
