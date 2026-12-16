'use client';

import Link from 'next/link';
import { Coffee, Gauge, PenTool, Rocket } from 'lucide-react';
import type { JSX } from 'react';
import { useI18n } from 'src/i18n/I18nProvider';

const SHOWCASE_COPY = {
  es: {
    eyebrow: 'Consultoría & Desarrollo para Fundadores',
    heading: '¿Tienes un producto que necesita arquitectura sólida y diseño con alma?',
    lead: 'Colaboro de forma selectiva con startups y equipos que buscan un desarrollo frontend/full-stack de alto nivel, sin burocracia de agencia y con trato directo de ingeniero a fundador.',
    card1Title: 'Prototipado rápido a producción',
    card1Body: 'De idea abstracta a producto funcional en semanas.',
    card2Title: 'Auditorías de rendimiento',
    card2Body: 'Optimización de latencia, bundle y Core Web Vitals.',
    card3Title: 'Diseño de interfaces a medida',
    card3Body: 'Sistemas visuales refinados sin plantillas genéricas.',
    primaryCta: 'Ver servicios y disponibilidad',
    secondaryCta: 'Agendar café virtual / Charla previa',
  },
  en: {
    eyebrow: 'Consultancy & Engineering for Founders',
    heading: 'Building a product that needs solid architecture and soulful design?',
    lead: 'I partner selectively with startups and product teams looking for high-bar frontend and full-stack engineering — no agency bureaucracy, direct engineer-to-founder collaboration.',
    card1Title: 'Rapid prototyping to production',
    card1Body: 'From abstract idea to working product in weeks.',
    card2Title: 'Performance audits',
    card2Body: 'Latency, bundle size, and Core Web Vitals optimization.',
    card3Title: 'Bespoke interface design',
    card3Body: 'Refined visual systems without generic templates.',
    primaryCta: 'View services & availability',
    secondaryCta: 'Book a virtual coffee / Intro chat',
  },
} as const;

export default function ServicesShowcase(): JSX.Element {
  const { locale, pathFor } = useI18n();
  const copy = SHOWCASE_COPY[locale];

  return (
    <section
      id="servicios"
      className="rounded-xl bg-surface-container-low border border-outline-variant/40 p-8 md:p-10 relative overflow-hidden scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative z-10 flex flex-col gap-6 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant/40 text-primary font-mono text-xs w-fit">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-container" aria-hidden="true" />
          <span>{copy.eyebrow}</span>
        </div>

        <h2 className="font-serif text-3xl md:text-4xl text-on-surface leading-tight font-normal">
          {copy.heading}
        </h2>

        <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed">
          {copy.lead}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-2">
          <div className="atelier-hover-shell group">
            <div className="atelier-hover-surface h-full p-4 rounded-lg bg-surface-container border border-outline-variant/20 group-hover:border-primary/40">
              <Rocket
                className="w-5 h-5 text-primary mb-2 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
              <p className="font-sans text-sm font-semibold text-on-surface">{copy.card1Title}</p>
              <p className="font-sans text-xs text-on-surface-variant mt-1 leading-relaxed">
                {copy.card1Body}
              </p>
            </div>
          </div>

          <div className="atelier-hover-shell group">
            <div className="atelier-hover-surface h-full p-4 rounded-lg bg-surface-container border border-outline-variant/20 group-hover:border-secondary/40">
              <Gauge
                className="w-5 h-5 text-secondary mb-2 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
              <p className="font-sans text-sm font-semibold text-on-surface">{copy.card2Title}</p>
              <p className="font-sans text-xs text-on-surface-variant mt-1 leading-relaxed">
                {copy.card2Body}
              </p>
            </div>
          </div>

          <div className="atelier-hover-shell group">
            <div className="atelier-hover-surface h-full p-4 rounded-lg bg-surface-container border border-outline-variant/20 group-hover:border-primary/40">
              <PenTool
                className="w-5 h-5 text-primary-container mb-2 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
              <p className="font-sans text-sm font-semibold text-on-surface">{copy.card3Title}</p>
              <p className="font-sans text-xs text-on-surface-variant mt-1 leading-relaxed">
                {copy.card3Body}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href={pathFor('services')}
            className="atelier-pressable group/cta inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container font-mono text-xs font-medium hover:bg-primary shadow-sm"
          >
            <span>{copy.primaryCta}</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-150 group-hover/cta:translate-x-0.5 motion-reduce:transform-none"
            >
              →
            </span>
          </Link>

          <Link
            href={pathFor('contact')}
            className="atelier-pressable inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-on-surface-variant hover:text-on-surface font-mono text-xs"
          >
            <Coffee className="w-4 h-4" aria-hidden="true" />
            <span>{copy.secondaryCta}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
