'use client';

import { useState, type FormEvent, type JSX } from 'react';
import { trackEvent } from 'lib/umami';
import { useI18n } from 'src/i18n/I18nProvider';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface DispatchCopy {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly confirmed: string;
  readonly emailLabel: string;
  readonly placeholder: string;
  readonly submit: string;
  readonly submitting: string;
  readonly invalidEmail: string;
  readonly rateLimited: string;
  readonly genericError: string;
  readonly networkError: string;
}

const DISPATCH_COPY: Record<'en' | 'es', DispatchCopy> = {
  en: {
    eyebrow: 'Periodic Dispatch',
    title: 'Notes & experiments in your inbox',
    description:
      'Receive new technical notes, code breakdowns, and reflections on independent software. No spam or promotional blasts.',
    confirmed: 'Subscription confirmed. Welcome to the workshop.',
    emailLabel: 'Email address',
    placeholder: 'you@email.com',
    submit: 'Subscribe',
    submitting: 'Subscribing…',
    invalidEmail: 'Please enter a valid email address.',
    rateLimited: 'Too many attempts. Please wait a few minutes and try again.',
    genericError: 'Could not complete your subscription. Please try again.',
    networkError: 'Connection error. Please check your network and try again.',
  },
  es: {
    eyebrow: 'Despacho Periódico',
    title: 'Notas y experimentos en tu correo',
    description:
      'Recibe nuevas notas técnicas, desgloses de código y reflexiones sobre software independiente. Sin spam ni boletines promocionales.',
    confirmed: 'Suscripción confirmada. Bienvenido al taller.',
    emailLabel: 'Correo electrónico',
    placeholder: 'tu@correo.com',
    submit: 'Suscribirme',
    submitting: 'Suscribiendo…',
    invalidEmail: 'Introduce un correo electrónico válido.',
    rateLimited: 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.',
    genericError: 'No se pudo completar la suscripción. Inténtalo de nuevo.',
    networkError: 'Error de conexión. Revisa tu red e inténtalo de nuevo.',
  },
};

export default function PeriodicDispatch(): JSX.Element {
  const { locale } = useI18n();
  const copy = DISPATCH_COPY[locale === 'en' ? 'en' : 'es'];
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (submitting) {
      return;
    }

    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setErrorMessage(copy.invalidEmail);
      return;
    }

    setErrorMessage('');
    setSubmitting(true);

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed, locale, website }),
      });

      if (response.ok) {
        trackEvent('newsletter-subscribe', { locale });
        setSubmitted(true);
        return;
      }

      setErrorMessage(response.status === 429 ? copy.rateLimited : copy.genericError);
    } catch {
      setErrorMessage(copy.networkError);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="despacho"
      className="p-6 md:p-8 rounded-xl bg-surface-container-low border border-outline-variant/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
    >
      <div className="flex flex-col gap-1 max-w-lg">
        <span className="font-mono text-xs text-outline uppercase tracking-wider">
          {copy.eyebrow}
        </span>
        <h3 className="font-sans text-lg font-semibold text-on-surface">{copy.title}</h3>
        <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
          {copy.description}
        </p>
      </div>

      {submitted ? (
        <p role="status" className="font-mono text-xs text-secondary">
          {copy.confirmed}
        </p>
      ) : (
        <form
          onSubmit={(event) => {
            void handleSubmit(event);
          }}
          noValidate
          className="flex flex-col gap-2 w-full md:w-auto"
        >
          <input
            id="dispatch-website"
            name="website"
            type="text"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="sr-only"
          />
          <div className="flex w-full md:w-auto items-center gap-2">
            <label htmlFor="dispatch-email" className="sr-only">
              {copy.emailLabel}
            </label>
            <input
              id="dispatch-email"
              type="email"
              required
              disabled={submitting}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={copy.placeholder}
              aria-invalid={errorMessage !== ''}
              className="px-3.5 py-2 rounded-lg bg-surface-container text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:border-primary/70 font-sans text-sm w-full sm:w-64 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={submitting}
              className="atelier-pressable px-4 py-2 rounded-lg bg-surface-container-high border border-outline-variant/50 text-primary hover:bg-surface-bright hover:border-primary/40 font-mono text-xs whitespace-nowrap cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? copy.submitting : copy.submit}
            </button>
          </div>
          {errorMessage !== '' && (
            <p role="alert" className="font-mono text-xs text-primary">
              {errorMessage}
            </p>
          )}
        </form>
      )}
    </section>
  );
}
