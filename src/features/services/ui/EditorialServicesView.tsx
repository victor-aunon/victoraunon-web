import type { JSX } from 'react';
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
      <ServicesHeroHeader data={data} />
      <CraftsmanshipPillars pillars={data.pillars} />
      <ServiceModalitiesSection intro={data.modalitiesIntro} modalities={data.modalities} />
      <ExecutionMethodologySection steps={data.executionSteps} />
      <FitCriteriaSection fitGroups={data.fitGroups} />
      <FaqAccordion faqs={data.faqs} />
      <DirectContactSection contact={data.contactProfile} availability={data.availability} />
    </div>
  );
}
