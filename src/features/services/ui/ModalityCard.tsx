import { ArrowDownRight, Check } from 'lucide-react';
import type { JSX } from 'react';
import type { ServiceModality } from '../domain/servicesTypes';

interface ModalityCardProps {
  readonly modality: ServiceModality;
}

export default function ModalityCard({ modality }: ModalityCardProps): JSX.Element {
  const cardSurfaceClass = modality.featured
    ? 'bg-surface-container-high border-primary/50 shadow-lg'
    : 'bg-surface-container-low border-outline-variant/35';

  const ctaClass = modality.featured
    ? 'bg-primary-container text-on-primary-container hover:bg-primary font-medium'
    : 'bg-surface-container border border-outline-variant/50 text-on-surface hover:border-primary/50 hover:text-primary';

  return (
    <article
      data-featured={modality.featured ? 'true' : 'false'}
      className={`rounded-xl border p-6 flex flex-col justify-between gap-6 transition-colors duration-200 ${cardSurfaceClass}`}
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-outline">
            Modalidad {modality.code}
          </span>
          {modality.badgeLabel ? (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary/15 border border-primary/40 text-primary font-mono text-xs">
              {modality.badgeLabel}
            </span>
          ) : null}
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-serif text-2xl text-on-surface font-normal leading-snug">
            {modality.title}
          </h3>
          <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
            {modality.summary}
          </p>
        </div>

        <ul className="flex flex-col gap-3 pt-4 border-t border-outline-variant/25">
          {modality.deliverables.map((deliverable) => (
            <li
              key={deliverable}
              className="flex items-start gap-2.5 font-sans text-sm text-on-surface-variant leading-snug"
            >
              <Check
                className={`w-4 h-4 mt-0.5 shrink-0 ${modality.featured ? 'text-primary' : 'text-secondary'}`}
                aria-hidden="true"
              />
              <span>{deliverable}</span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href="#contacto-directo"
        className={`inline-flex items-center justify-between gap-2 w-full px-4 py-3 rounded-lg font-mono text-xs tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${ctaClass}`}
      >
        <span>{modality.ctaLabel}</span>
        <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </a>
    </article>
  );
}
