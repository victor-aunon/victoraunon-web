import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { JSX } from 'react';

export default function ConsultancyCta(): JSX.Element {
  return (
    <section
      aria-labelledby="consultancy-cta-heading"
      className="mt-16 rounded-2xl bg-surface-container-low border border-primary-container/35 p-8 md:p-10"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary mb-3">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Para Fundadores y Equipos Técnicos</span>
          </p>
          <h2
            id="consultancy-cta-heading"
            className="font-serif text-2xl sm:text-3xl text-on-surface mb-3"
          >
            ¿Necesitas arquitectura frontend con rigor de taller?
          </h2>
          <p className="font-sans text-sm sm:text-base leading-relaxed text-on-surface-variant">
            Ayudo a equipos de producto a simplificar sistemas complejos, acelerar el rendimiento
            percibido y establecer bases técnicas sostenibles sin deuda innecesaria.
          </p>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary-container text-on-primary-container hover:bg-primary font-mono text-xs font-medium tracking-wide transition-colors duration-200 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span>Hablemos de tu proyecto</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
