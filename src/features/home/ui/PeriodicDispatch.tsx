'use client';

import { useState, type FormEvent, type JSX } from 'react';
import { useI18n } from 'src/i18n/I18nProvider';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function PeriodicDispatch(): JSX.Element {
  const { locale } = useI18n();
  const isEn = locale === 'en';
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setErrorMessage(
        isEn ? 'Please enter a valid email address.' : 'Introduce un correo electrónico válido.',
      );
      return;
    }
    setErrorMessage('');
    setSubmitted(true);
  }

  return (
    <section
      id="despacho"
      className="p-6 md:p-8 rounded-xl bg-surface-container-low border border-outline-variant/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
    >
      <div className="flex flex-col gap-1 max-w-lg">
        <span className="font-mono text-xs text-outline uppercase tracking-wider">
          {isEn ? 'Periodic Dispatch' : 'Despacho Periódico'}
        </span>
        <h3 className="font-sans text-lg font-semibold text-on-surface">
          {isEn ? 'Notes & experiments in your inbox' : 'Notas y experimentos en tu correo'}
        </h3>
        <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
          {isEn
            ? 'Receive new technical notes, code breakdowns, and reflections on independent software. No spam or promotional blasts.'
            : 'Recibe nuevas notas técnicas, desgloses de código y reflexiones sobre software independiente. Sin spam ni boletines promocionales.'}
        </p>
      </div>

      {submitted ? (
        <p role="status" className="font-mono text-xs text-secondary">
          {isEn
            ? 'Subscription confirmed. Welcome to the workshop.'
            : 'Suscripción confirmada. Bienvenido al taller.'}
        </p>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2 w-full md:w-auto">
          <div className="flex w-full md:w-auto items-center gap-2">
            <label htmlFor="dispatch-email" className="sr-only">
              {isEn ? 'Email address' : 'Correo electrónico'}
            </label>
            <input
              id="dispatch-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={isEn ? 'you@email.com' : 'tu@correo.com'}
              aria-invalid={errorMessage !== ''}
              className="px-3.5 py-2 rounded-lg bg-surface-container text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:border-primary/70 font-sans text-sm w-full sm:w-64"
            />
            <button
              type="submit"
              className="atelier-pressable px-4 py-2 rounded-lg bg-surface-container-high border border-outline-variant/50 text-primary hover:bg-surface-bright hover:border-primary/40 font-mono text-xs whitespace-nowrap cursor-pointer"
            >
              {isEn ? 'Subscribe' : 'Suscribirme'}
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
