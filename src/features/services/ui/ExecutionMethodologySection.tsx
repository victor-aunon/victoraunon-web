import type { JSX } from 'react';
import type { ExecutionStep } from '../domain/servicesTypes';

interface ExecutionMethodologySectionProps {
  readonly steps: readonly ExecutionStep[];
}

export default function ExecutionMethodologySection({
  steps,
}: ExecutionMethodologySectionProps): JSX.Element {
  return (
    <section
      aria-labelledby="metodologia-ejecucion-heading"
      className="flex flex-col gap-8 py-14 border-b border-outline-variant/30"
    >
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          03 / Metodología de Ejecución
        </p>
        <h2
          id="metodologia-ejecucion-heading"
          className="font-serif text-3xl sm:text-4xl text-on-surface font-normal"
        >
          Qué esperar al trabajar conmigo
        </h2>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step) => (
          <li
            key={step.order}
            className="rounded-xl bg-surface-container-low border border-outline-variant/35 p-6 flex flex-col justify-between gap-6"
          >
            <div className="flex flex-col gap-3">
              <span className="font-mono text-sm text-primary tracking-widest">{step.order}</span>
              <h3 className="font-serif text-2xl text-on-surface font-normal leading-snug">
                {step.title}
              </h3>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                {step.description}
              </p>
            </div>

            <p className="pt-4 border-t border-outline-variant/25 font-mono text-xs uppercase tracking-wider text-outline">
              {step.metricLabel}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
