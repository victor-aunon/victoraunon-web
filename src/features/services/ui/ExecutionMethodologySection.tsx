'use client';

import type { JSX } from 'react';
import { useI18n } from 'src/i18n/I18nProvider';
import type { ExecutionStep } from '../domain/servicesTypes';

interface ExecutionMethodologySectionProps {
  readonly steps: readonly ExecutionStep[];
}

export default function ExecutionMethodologySection({
  steps,
}: ExecutionMethodologySectionProps): JSX.Element {
  const { locale } = useI18n();
  const isEn = locale === 'en';
  return (
    <section
      aria-labelledby="metodologia-ejecucion-heading"
      className="flex flex-col gap-8 py-14 border-b border-outline-variant/30"
    >
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          {isEn ? '03 / Execution Methodology' : '03 / Metodología de Ejecución'}
        </p>
        <h2
          id="metodologia-ejecucion-heading"
          className="font-serif text-3xl sm:text-4xl text-on-surface font-normal"
        >
          {isEn ? 'What to expect when working with me' : 'Qué esperar al trabajar conmigo'}
        </h2>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step) => (
          <li key={step.order} className="atelier-hover-shell group h-full">
            <div className="atelier-hover-surface h-full rounded-xl bg-surface-container-low border border-outline-variant/35 group-hover:border-primary/45 group-hover:bg-surface-container p-6 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-sm text-primary tracking-widest transition-transform duration-200 inline-block w-fit group-hover:translate-x-0.5 motion-reduce:transform-none">
                  {step.order}
                </span>
                <h3 className="font-serif text-2xl text-on-surface font-normal leading-snug">
                  {step.title}
                </h3>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                  {step.description}
                </p>
              </div>

              <p className="pt-4 border-t border-outline-variant/25 font-mono text-xs uppercase tracking-wider text-outline group-hover:text-on-surface-variant transition-colors duration-200">
                {step.metricLabel}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
