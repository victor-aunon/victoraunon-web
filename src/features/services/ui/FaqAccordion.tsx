'use client';

import { ChevronDown } from 'lucide-react';
import { useState, type JSX } from 'react';
import { useI18n } from 'src/i18n/I18nProvider';
import type { FaqEntry } from '../domain/servicesTypes';

interface FaqAccordionProps {
  readonly faqs: readonly FaqEntry[];
}

export default function FaqAccordion({ faqs }: FaqAccordionProps): JSX.Element {
  const { locale } = useI18n();
  const isEn = locale === 'en';
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(
    () => new Set(faqs.filter((faq) => faq.defaultOpen).map((faq) => faq.id)),
  );

  function toggleFaq(id: string): void {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <section
      aria-labelledby="claridad-operativa-heading"
      className="flex flex-col gap-8 py-14 border-b border-outline-variant/30"
    >
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          {isEn ? '05 / Operational Clarity' : '05 / Claridad Operativa'}
        </p>
        <h2
          id="claridad-operativa-heading"
          className="font-serif text-3xl sm:text-4xl text-on-surface font-normal"
        >
          {isEn ? 'Frequently Asked Questions' : 'Preguntas Frecuentes'}
        </h2>
      </div>

      <div className="flex flex-col divide-y divide-outline-variant/30 rounded-xl bg-surface-container-low border border-outline-variant/35 overflow-hidden">
        {faqs.map((faq) => {
          const isOpen = openIds.has(faq.id);
          const panelId = `faq-panel-${faq.id}`;
          const buttonId = `faq-trigger-${faq.id}`;

          return (
            <div
              key={faq.id}
              className={`flex flex-col transition-colors duration-200 ${
                isOpen ? 'bg-surface-container/50' : ''
              }`}
            >
              <h3 className="font-sans">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-surface-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span
                    className={`font-serif text-lg sm:text-xl font-normal transition-colors duration-150 ${
                      isOpen ? 'text-primary' : 'text-on-surface'
                    }`}
                  >
                    {faq.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 text-primary shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!isOpen}
                data-open={isOpen ? 'true' : 'false'}
                className="atelier-accordion-panel"
              >
                <div className="atelier-accordion-inner">
                  <p className="px-6 pb-6 pt-1 font-sans text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
