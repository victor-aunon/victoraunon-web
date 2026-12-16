'use client';

import ReadingHorizon from 'components/ui/ReadingHorizon';
import ScrollReveal from 'components/ui/ScrollReveal';
import type { JSX } from 'react';
import type { AboutViewModel } from '../domain/aboutTypes';
import AboutHeroSection from './AboutHeroSection';
import CareerTimelineSection from './CareerTimelineSection';
import ConnectionBridgeSection from './ConnectionBridgeSection';
import ManifestoSection from './ManifestoSection';
import ToolboxSection from './ToolboxSection';

interface EditorialAboutViewProps {
  readonly data: AboutViewModel;
}

export default function EditorialAboutView({ data }: EditorialAboutViewProps): JSX.Element {
  return (
    <div className="relative w-full max-w-6xl mx-auto px-5 md:px-12 pb-20">
      <ReadingHorizon />

      <AboutHeroSection hero={data.hero} />

      <ScrollReveal>
        <ManifestoSection data={data.manifesto} />
      </ScrollReveal>

      <ScrollReveal>
        <CareerTimelineSection data={data.timeline} />
      </ScrollReveal>

      <ScrollReveal>
        <ToolboxSection data={data.toolbox} />
      </ScrollReveal>

      <ScrollReveal>
        <ConnectionBridgeSection data={data.bridge} />
      </ScrollReveal>
    </div>
  );
}
