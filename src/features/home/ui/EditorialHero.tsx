'use client';

import { useRef, type JSX } from 'react';
import type { EditorialFilter } from 'src/features/home/domain/editorialCategory';
import { useI18n } from 'src/i18n/I18nProvider';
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
  const { locale } = useI18n();
  const isEn = locale === 'en';

  return (
    <section ref={heroRef} className="relative overflow-hidden pt-8 pb-4 flex flex-col gap-7">
      <HeroDraftingCanvas containerRef={heroRef} />

      <div className="relative z-10 flex flex-col gap-4 max-w-4xl">
        <div className="flex items-center gap-2.5 text-secondary font-mono text-xs tracking-wider uppercase">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-secondary/50 opacity-75 animate-ping motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
          </span>
          <span>
            {isEn
              ? 'Engineering Logbook & Workshop Notebook'
              : 'Bitácora de Ingeniería & Cuaderno de Taller'}
          </span>
        </div>

        <h1 className="font-serif text-4xl md:text-5xl text-on-surface leading-tight tracking-tight font-normal">
          {isEn
            ? 'Exploring the intersection of web engineering, '
            : 'Explorando la intersección entre ingeniería web, '}
          <span className="atelier-editorial-focus text-primary italic font-normal">
            {isEn ? 'thoughtful design' : 'diseño sensible'}
          </span>{' '}
          {isEn ? 'and artisanal software.' : 'y software artesanal.'}
        </h1>

        <p className="font-sans text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          {isEn
            ? 'Field notes, step-by-step tutorials, and independent projects by a full-stack developer. Building useful software with patience, sobriety, and rigor.'
            : 'Notas de campo, tutoriales paso a paso y proyectos independientes por un desarrollador full stack. Construyendo cosas útiles con paciencia, sobriedad y rigor.'}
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
