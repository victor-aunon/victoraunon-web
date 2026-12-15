import { Clock, ShieldCheck } from 'lucide-react';
import type { JSX } from 'react';
import type { ServicesViewModel } from '../domain/servicesTypes';
import AvailabilityBadge from './AvailabilityBadge';

interface ServicesHeroHeaderProps {
  readonly data: ServicesViewModel;
}

export default function ServicesHeroHeader({ data }: ServicesHeroHeaderProps): JSX.Element {
  return (
    <header className="flex flex-col gap-10 pb-14 border-b border-outline-variant/30">
      <div className="relative flex flex-wrap items-center justify-between gap-3 pb-4 font-mono text-xs text-on-surface-variant">
        <span className="inline-flex items-center gap-2 uppercase tracking-wider text-primary">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-container" aria-hidden="true" />
          <span>{data.contextLabel}</span>
        </span>
        <span className="uppercase tracking-widest text-outline">{data.referenceCode}</span>
        <span
          aria-hidden="true"
          className="atelier-rule-draw absolute inset-x-0 bottom-0 h-px bg-outline-variant/40"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
        <div className="lg:col-span-8 flex flex-col gap-6">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-on-surface leading-tight font-normal tracking-tight">
            {data.headlinePrefix}
            <em className="atelier-editorial-focus italic text-primary font-normal">
              {data.headlineEmphasis}
            </em>
            {data.headlineSuffix}
          </h1>

          <p className="font-sans text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-2xl">
            {data.leadCopy}
          </p>
        </div>

        <aside
          aria-label="Estado del Atelier"
          className="atelier-card-settle lg:col-span-4 rounded-xl bg-surface-container-low border border-outline-variant/40 hover:border-primary/40 transition-colors duration-200 p-6 flex flex-col gap-5"
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-outline-variant/25">
            <span className="font-mono text-xs uppercase tracking-widest text-outline">
              Estado del Atelier
            </span>
          </div>

          <AvailabilityBadge availability={data.availability} variant="header" />

          <dl className="flex flex-col gap-3 pt-1 font-sans text-sm text-on-surface-variant">
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <dt className="sr-only">Respuesta inicial</dt>
              <dd>
                Respuesta inicial:{' '}
                <strong className="font-medium text-on-surface">
                  {data.availability.responseGuarantee}
                </strong>
              </dd>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
              <dt className="sr-only">Confidencialidad</dt>
              <dd>{data.availability.ndaGuarantee}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </header>
  );
}
