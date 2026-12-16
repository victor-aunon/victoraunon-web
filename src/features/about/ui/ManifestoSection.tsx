import type { JSX } from 'react';
import type { ManifestoSectionData } from '../domain/aboutTypes';
import ManifestoCard from './ManifestoCard';

interface ManifestoSectionProps {
  readonly data: ManifestoSectionData;
}

export default function ManifestoSection({ data }: ManifestoSectionProps): JSX.Element {
  return (
    <section
      aria-labelledby="about-manifesto-heading"
      className="relative w-full py-16 md:py-20 border-t border-outline-variant/20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <span className="font-mono text-xs text-primary uppercase tracking-widest block mb-2">
            {data.eyebrow}
          </span>
          <h2
            id="about-manifesto-heading"
            className="font-serif text-3xl md:text-4xl text-on-surface font-normal tracking-tight"
          >
            {data.title}
          </h2>
        </div>

        <p className="font-sans text-sm text-on-surface-variant max-w-md leading-relaxed">
          {data.lead}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.principles.map((principle) => (
          <ManifestoCard key={principle.id} principle={principle} />
        ))}
      </div>
    </section>
  );
}
