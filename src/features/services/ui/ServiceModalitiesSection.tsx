'use client';

import type { JSX } from 'react';
import { useI18n } from 'src/i18n/I18nProvider';
import type { ServiceModality } from '../domain/servicesTypes';
import ModalityCard from './ModalityCard';

interface ServiceModalitiesSectionProps {
  readonly intro: string;
  readonly modalities: readonly ServiceModality[];
}

export default function ServiceModalitiesSection({
  intro,
  modalities,
}: ServiceModalitiesSectionProps): JSX.Element {
  const { locale } = useI18n();
  const isEn = locale === 'en';
  return (
    <section
      aria-labelledby="tarifas-transparentes-heading"
      className="flex flex-col gap-8 py-14 border-b border-outline-variant/30"
    >
      <div className="flex flex-col gap-3 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          {isEn ? '02 / Transparent Pricing' : '02 / Tarifas Transparentes'}
        </p>
        <h2
          id="tarifas-transparentes-heading"
          className="font-serif text-3xl sm:text-4xl text-on-surface font-normal"
        >
          {isEn ? 'Engagement Models' : 'Modelos de Contratación'}
        </h2>
        <p className="font-sans text-base text-on-surface-variant leading-relaxed">{intro}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2">
        {modalities.map((modality) => (
          <ModalityCard key={modality.id} modality={modality} />
        ))}
      </div>
    </section>
  );
}
