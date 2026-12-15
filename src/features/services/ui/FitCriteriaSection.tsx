import { CheckCircle2, XCircle } from 'lucide-react';
import type { JSX } from 'react';
import type { FitCriterionGroup } from '../domain/servicesTypes';

interface FitCriteriaSectionProps {
  readonly fitGroups: readonly [FitCriterionGroup, FitCriterionGroup];
}

export default function FitCriteriaSection({ fitGroups }: FitCriteriaSectionProps): JSX.Element {
  return (
    <section
      aria-labelledby="calificacion-interes-heading"
      className="flex flex-col gap-8 py-14 border-b border-outline-variant/30"
    >
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          04 / Calificación de Interés
        </p>
        <h2
          id="calificacion-interes-heading"
          className="font-serif text-3xl sm:text-4xl text-on-surface font-normal"
        >
          Criterios de Selección Mutua
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {fitGroups.map((group) => {
          const isPositive = group.tone === 'positive';
          const borderTone = isPositive ? 'border-secondary/35' : 'border-tertiary/30';
          const badgeTone = isPositive ? 'text-secondary' : 'text-tertiary';

          return (
            <article
              key={group.tone}
              className={`rounded-xl bg-surface-container-low border p-6 sm:p-8 flex flex-col gap-6 ${borderTone}`}
            >
              <div className="flex items-center gap-3 pb-4 border-b border-outline-variant/25">
                {isPositive ? (
                  <CheckCircle2 className={`w-5 h-5 shrink-0 ${badgeTone}`} aria-hidden="true" />
                ) : (
                  <XCircle className={`w-5 h-5 shrink-0 ${badgeTone}`} aria-hidden="true" />
                )}
                <h3 className="font-serif text-2xl text-on-surface font-normal">{group.title}</h3>
              </div>

              <ol className="flex flex-col gap-2">
                {group.items.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed rounded-lg px-2.5 py-2 -mx-2.5 hover:bg-surface-container/70 hover:text-on-surface transition-colors duration-150"
                  >
                    <span className={`font-mono text-xs mt-1 shrink-0 ${badgeTone}`}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </article>
          );
        })}
      </div>
    </section>
  );
}
