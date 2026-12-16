import { MapPin } from 'lucide-react';
import type { JSX } from 'react';
import type { AboutHeroProfile } from '../domain/aboutTypes';
import AboutPortraitCard from './AboutPortraitCard';

interface AboutHeroSectionProps {
  readonly hero: AboutHeroProfile;
}

export default function AboutHeroSection({ hero }: AboutHeroSectionProps): JSX.Element {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative w-full pt-8 md:pt-12 pb-16 md:pb-20"
    >
      <div className="flex items-center gap-3 mb-6">
        <span
          aria-hidden="true"
          className="inline-block w-2 h-2 rounded-full bg-primary-container shrink-0"
        />
        <span className="font-mono text-xs uppercase tracking-widest text-primary-container">
          {hero.sectionTracker}
        </span>
        <span aria-hidden="true" className="atelier-rule-draw h-px flex-1 bg-outline-variant/30" />
        <span className="font-mono text-xs text-outline shrink-0">{hero.atelierCode}</span>
      </div>

      <div className="max-w-4xl mb-12">
        <h1
          id="about-hero-heading"
          className="font-serif text-4xl sm:text-5xl md:text-6xl text-on-surface tracking-tight leading-tight font-normal"
        >
          {hero.headlinePrefix}
          <em className="atelier-editorial-focus font-serif italic text-primary font-normal">
            {hero.headlineEmphasis}
          </em>
          {hero.headlineSuffix}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-7 flex flex-col gap-6 font-sans text-base md:text-lg text-on-surface-variant leading-relaxed">
          {hero.bioParagraphs.map((paragraph, index) => (
            <p
              key={paragraph.slice(0, 24)}
              className={
                index === 0
                  ? 'text-on-surface font-normal leading-relaxed first-letter:float-left first-letter:text-5xl first-letter:font-serif first-letter:text-primary-container first-letter:leading-none first-letter:pr-2 first-letter:pt-1'
                  : 'leading-relaxed'
              }
            >
              {paragraph}
            </p>
          ))}

          <div className="pt-4 flex flex-wrap items-center gap-4 atelier-status-settle">
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg bg-surface-container-high/70 border border-outline-variant/30 shadow-sm backdrop-blur-sm">
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-secondary-fixed opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
              </span>
              <span className="font-mono text-xs text-on-surface">{hero.availabilityLabel}</span>
            </div>

            <div className="inline-flex items-center gap-2 text-outline font-mono text-xs">
              <MapPin className="w-4 h-4 text-primary-container shrink-0" aria-hidden="true" />
              <span>{hero.locationLabel}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <AboutPortraitCard portrait={hero.portrait} />
        </div>
      </div>
    </section>
  );
}
