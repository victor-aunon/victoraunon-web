import type { JSX } from 'react';
import ReadingHorizon from 'components/ui/ReadingHorizon';
import ScrollReveal from 'components/ui/ScrollReveal';
import type { ServicesViewModel } from '../domain/servicesTypes';
import CraftsmanshipPillars from './CraftsmanshipPillars';
import DirectContactSection from './DirectContactSection';
import ExecutionMethodologySection from './ExecutionMethodologySection';
import FaqAccordion from './FaqAccordion';
import FitCriteriaSection from './FitCriteriaSection';
import ServiceModalitiesSection from './ServiceModalitiesSection';
import ServicesHeroHeader from './ServicesHeroHeader';

interface EditorialServicesViewProps {
  readonly data: ServicesViewModel;
}

export default function EditorialServicesView({ data }: EditorialServicesViewProps): JSX.Element {
  return (
    <div className="flex flex-col">
      <ReadingHorizon />
      <ServicesHeroHeader data={data} />

      <ScrollReveal>
        <CraftsmanshipPillars pillars={data.pillars} />
      </ScrollReveal>

      <ScrollReveal>
        <ServiceModalitiesSection intro={data.modalitiesIntro} modalities={data.modalities} />
      </ScrollReveal>

      <ScrollReveal>
        <ExecutionMethodologySection steps={data.executionSteps} />
      </ScrollReveal>

      <ScrollReveal>
        <FitCriteriaSection fitGroups={data.fitGroups} />
      </ScrollReveal>

      <ScrollReveal>
        <FaqAccordion faqs={data.faqs} />
      </ScrollReveal>

      <ScrollReveal>
        <DirectContactSection contact={data.contactProfile} availability={data.availability} />
      </ScrollReveal>
    </div>
  );
}
