import type { JSX } from 'react';
import type { ManifestoPrinciple } from '../domain/aboutTypes';

interface ManifestoCardProps {
  readonly principle: ManifestoPrinciple;
}

export default function ManifestoCard({ principle }: ManifestoCardProps): JSX.Element {
  return (
    <article className="atelier-hover-shell group h-full">
      <div className="atelier-hover-surface h-full p-7 rounded-xl bg-surface-container-low border border-outline-variant/30 hover:border-primary-container/40 transition-colors duration-200 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between gap-3 mb-4">
            <span className="font-serif text-3xl text-primary-container/80 group-hover:text-primary transition-colors">
              {principle.numeral}
            </span>
            <span className="font-mono text-xs text-outline tracking-wider uppercase">
              {principle.codeLabel}
            </span>
          </div>

          <h3 className="font-sans text-xl font-semibold text-on-surface mb-3 tracking-tight">
            {principle.title}
          </h3>

          <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
            {principle.description}
          </p>
        </div>

        <div className="pt-6 mt-6 border-t border-outline-variant/15 flex items-center justify-between gap-3 text-outline font-mono text-xs">
          <span>{principle.footerLeft}</span>
          <span className="text-primary/80 text-right">{principle.footerRight}</span>
        </div>
      </div>
    </article>
  );
}
