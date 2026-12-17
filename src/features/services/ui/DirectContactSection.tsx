import Link from 'next/link';
import { Calendar, Mail, MapPin } from 'lucide-react';
import BorderGlowWrapper from 'components/ui/BorderGlow';
import type { JSX } from 'react';
import type { AtelierAvailability, DirectContactProfile } from '../domain/servicesTypes';
import AuthorPortrait from './AuthorPortrait';
import AvailabilityBadge from './AvailabilityBadge';

interface DirectContactSectionProps {
  readonly contact: DirectContactProfile;
  readonly availability: AtelierAvailability;
}

export default function DirectContactSection({
  contact,
  availability,
}: DirectContactSectionProps): JSX.Element {
  return (
    <section
      id="contacto-directo"
      aria-labelledby="atelier-directo-heading"
      className="atelier-target-section scroll-mt-28 pt-14 pb-6"
    >
      <div className="atelier-target-card rounded-2xl bg-surface-container-low border border-outline-variant/40 p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none"
        />

        <div className="lg:col-span-7 relative z-10 flex flex-col gap-6">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            Atelier Directo
          </p>

          <h2
            id="atelier-directo-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-5xl text-on-surface font-normal leading-tight"
          >
            Conversemos sobre tu visión técnica.
          </h2>

          <p className="font-sans text-base text-on-surface-variant leading-relaxed max-w-xl">
            Cuéntame el reto, el momento de tu producto y el horizonte temporal. Te respondo
            personalmente en menos de 24 horas laborables con una valoración honesta.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={`mailto:${contact.email}`}
              data-umami-event="direct-email-click"
              data-umami-event-source="services"
              className="atelier-pressable group/mail inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary font-mono text-xs font-medium tracking-wide focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Mail
                className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover/mail:-translate-y-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
              <span>{contact.email}</span>
            </a>

            {contact.bookingIsExternal ? (
              <a
                href={contact.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="booking-click"
                data-umami-event-source="services"
                className="atelier-pressable group/cal inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-surface-container-high border border-outline-variant/50 text-on-surface hover:border-primary/50 hover:text-primary font-mono text-xs tracking-wide focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Calendar
                  className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover/cal:-translate-y-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
                <span>{contact.bookingCtaLabel}</span>
              </a>
            ) : (
              <Link
                href={contact.bookingUrl}
                data-umami-event="booking-click"
                data-umami-event-source="services"
                className="atelier-pressable group/cal inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-surface-container-high border border-outline-variant/50 text-on-surface hover:border-primary/50 hover:text-primary font-mono text-xs tracking-wide focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Calendar
                  className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover/cal:-translate-y-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
                <span>{contact.bookingCtaLabel}</span>
              </Link>
            )}
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 border-t border-outline-variant/25 font-mono text-xs text-outline">
            {contact.administrativeNotes.map((note) => (
              <li key={note} className="inline-flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-primary-container" aria-hidden="true" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 relative z-10">
          <BorderGlowWrapper>
            <aside
              aria-label="Sello editorial del autor"
              className="rounded-xl bg-surface-container border border-outline-variant/35 p-6 sm:p-7 flex flex-col gap-5 w-full"
            >
              <div className="flex items-center gap-4">
                <AuthorPortrait
                  src={contact.authorPortraitUrl}
                  name={contact.authorName}
                  initials={contact.authorInitials}
                />
                <div className="flex flex-col gap-0.5">
                  <p className="font-serif text-xl text-on-surface">{contact.authorName}</p>
                  <p className="font-sans text-xs text-on-surface-variant">{contact.authorRole}</p>
                </div>
              </div>

              <blockquote className="font-serif italic text-base text-on-surface-variant leading-relaxed border-l-2 border-primary-container/50 pl-4">
                {contact.authorQuote}
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant/25">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-outline">
                  <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                  <span>{contact.authorLocation}</span>
                </span>
                <AvailabilityBadge availability={availability} variant="compact" />
              </div>
            </aside>
          </BorderGlowWrapper>
        </div>
      </div>
    </section>
  );
}
