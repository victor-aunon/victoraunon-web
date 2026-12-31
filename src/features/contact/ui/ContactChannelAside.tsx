import { Calendar, Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import BorderGlowWrapper from 'components/ui/BorderGlow';
import AuthorPortrait from 'src/features/services/ui/AuthorPortrait';
import type { JSX } from 'react';
import type { Dictionary } from 'src/i18n/types';

const DIRECT_EMAIL = 'hola@victoraunon.com';

interface ContactChannelAsideProps {
  readonly copy: Dictionary['contactPage'];
  readonly bookingUrl?: string;
  readonly whatsappNumber?: string;
}

export default function ContactChannelAside({
  copy,
  bookingUrl = '',
  whatsappNumber = '',
}: ContactChannelAsideProps): JSX.Element {
  const trimmedBookingUrl = bookingUrl.trim();
  const hasBookingUrl = trimmedBookingUrl.length > 0;
  const sanitizedWhatsapp = whatsappNumber.replace(/\D/g, '');
  const hasWhatsapp = sanitizedWhatsapp.length > 0;
  const whatsappHref = hasWhatsapp
    ? `https://wa.me/${sanitizedWhatsapp}?text=${encodeURIComponent(copy.whatsappPrefill)}`
    : '';

  return (
    <BorderGlowWrapper>
      <aside
        aria-labelledby="contact-aside-heading"
        className="rounded-xl bg-surface-container border border-outline-variant/40 p-6 sm:p-8 flex flex-col gap-6 w-full"
      >
        <div className="flex items-center gap-4">
          <AuthorPortrait
            src="https://github.com/victor-aunon.png?size=168"
            name="Víctor Auñón"
            initials="VA"
          />
          <div className="flex flex-col gap-0.5">
            <h2
              id="contact-aside-heading"
              className="font-serif text-2xl font-normal text-on-surface"
            >
              {copy.asideTitle}
            </h2>
          </div>
        </div>

        <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
          {copy.asideDescription}
        </p>

        <div className="flex flex-col gap-3">
          <a
            href={`mailto:${DIRECT_EMAIL}`}
            data-umami-event="direct-email-click"
            data-umami-event-source="contact"
            className="atelier-pressable inline-flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-surface-container-high border border-outline-variant/40 text-on-surface hover:border-primary/50 hover:text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="inline-flex items-center gap-2.5 min-w-0">
              <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs truncate">{DIRECT_EMAIL}</span>
            </span>
            <span className="font-mono text-xs text-outline shrink-0">{copy.directEmailLabel}</span>
          </a>

          {hasWhatsapp ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="whatsapp-click"
              data-umami-event-source="contact"
              className="atelier-pressable inline-flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-surface-container-high border border-outline-variant/40 text-on-surface hover:border-primary/50 hover:text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <MessageCircle className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs truncate">{copy.whatsappLabel}</span>
              </span>
              <span className="font-mono text-xs text-outline shrink-0">{copy.whatsappBadge}</span>
            </a>
          ) : null}

          {hasBookingUrl ? (
            <a
              href={trimmedBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="booking-click"
              data-umami-event-source="contact"
              className="atelier-pressable inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary font-mono text-xs font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{copy.bookingCtaLabel}</span>
            </a>
          ) : null}
        </div>

        <ul className="flex flex-col gap-3 pt-5 border-t border-outline-variant/40 font-mono text-xs text-on-surface-variant">
          <li className="inline-flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
            <span>{copy.responseSla}</span>
          </li>
          <li className="inline-flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <span>{copy.locationLabel}</span>
          </li>
        </ul>
      </aside>
    </BorderGlowWrapper>
  );
}
