import Link from 'next/link';
import { Coffee, Gauge, PenTool, Rocket } from 'lucide-react';
import type { JSX } from 'react';

export default function ServicesShowcase(): JSX.Element {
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
          <span>Consultoría &amp; Desarrollo para Fundadores</span>
        </div>

        <h2 className="font-serif text-3xl md:text-4xl text-on-surface leading-tight font-normal">
          ¿Tienes un producto que necesita arquitectura sólida y diseño con alma?
        </h2>

        <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed">
          Colaboro de forma selectiva con startups y equipos que buscan un desarrollo
          frontend/full-stack de alto nivel, sin burocracia de agencia y con trato directo de
          ingeniero a fundador.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-2">
          <div className="atelier-hover-shell group">
            <div className="atelier-hover-surface h-full p-4 rounded-lg bg-surface-container border border-outline-variant/20 group-hover:border-primary/40">
              <Rocket
                className="w-5 h-5 text-primary mb-2 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
              <p className="font-sans text-sm font-semibold text-on-surface">
                Prototipado rápido a producción
              </p>
              <p className="font-sans text-xs text-on-surface-variant mt-1 leading-relaxed">
                De idea abstracta a producto funcional en semanas.
              </p>
            </div>
          </div>

          <div className="atelier-hover-shell group">
            <div className="atelier-hover-surface h-full p-4 rounded-lg bg-surface-container border border-outline-variant/20 group-hover:border-secondary/40">
              <Gauge
                className="w-5 h-5 text-secondary mb-2 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
              <p className="font-sans text-sm font-semibold text-on-surface">
                Auditorías de rendimiento
              </p>
              <p className="font-sans text-xs text-on-surface-variant mt-1 leading-relaxed">
                Optimización de latencia, bundle y Core Web Vitals.
              </p>
            </div>
          </div>

          <div className="atelier-hover-shell group">
            <div className="atelier-hover-surface h-full p-4 rounded-lg bg-surface-container border border-outline-variant/20 group-hover:border-primary/40">
              <PenTool
                className="w-5 h-5 text-primary-container mb-2 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
              <p className="font-sans text-sm font-semibold text-on-surface">
                Diseño de interfaces a medida
              </p>
              <p className="font-sans text-xs text-on-surface-variant mt-1 leading-relaxed">
                Sistemas visuales refinados sin plantillas genéricas.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="/services"
            className="atelier-pressable group/cta inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container font-mono text-xs font-medium hover:bg-primary shadow-sm"
          >
            <span>Ver servicios y disponibilidad</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-150 group-hover/cta:translate-x-0.5 motion-reduce:transform-none"
            >
              →
            </span>
          </Link>

          <Link
            href="/contact"
            className="atelier-pressable inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-on-surface-variant hover:text-on-surface font-mono text-xs"
          >
            <Coffee className="w-4 h-4" aria-hidden="true" />
            <span>Agendar café virtual / Charla previa</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
