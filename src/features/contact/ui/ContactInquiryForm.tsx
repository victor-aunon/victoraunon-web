'use client';

import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { useState, type FormEvent, type JSX } from 'react';
import { trackEvent } from 'lib/umami';
import { useI18n } from 'src/i18n/I18nProvider';
import type { Dictionary } from 'src/i18n/types';
import { CONTACT_TOPICS, type ContactFieldErrors, type ContactTopic } from '../domain/contactTypes';
import { validateContactInput } from '../domain/contactValidation';

const CLIENT_VALIDATION_OFFSET_MS = 5_000;

function describedBy(hasError: unknown, id: string): string | undefined {
  return hasError ? id : undefined;
}

interface ContactInquiryFormProps {
  readonly copy: Dictionary['contactPage'];
}

export default function ContactInquiryForm({ copy }: ContactInquiryFormProps): JSX.Element {
  const { locale, pathFor } = useI18n();
  const [topic, setTopic] = useState<ContactTopic>('architecture');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [website, setWebsite] = useState('');
  const [startedAt, setStartedAt] = useState<number>(() => Date.now());
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function resetForm(): void {
    setTopic('architecture');
    setName('');
    setEmail('');
    setMessage('');
    setPrivacyAccepted(false);
    setWebsite('');
    setStartedAt(Date.now());
    setFieldErrors({});
    setSubmitError('');
    setSubmitted(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (submitting) {
      return;
    }

    const payload = {
      name,
      email,
      topic,
      message,
      privacyAccepted,
      website,
      startedAt,
      locale,
    };

    const validation = validateContactInput(payload, startedAt + CLIENT_VALIDATION_OFFSET_MS);
    if (!validation.ok) {
      setFieldErrors(validation.fields);
      setSubmitError('');
      return;
    }

    setFieldErrors({});
    setSubmitError('');
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        trackEvent('contact-form-submit', { locale, topic });
        setSubmitted(true);
        return;
      }

      setSubmitError(response.status === 429 ? copy.rateLimitedMessage : copy.errorMessage);
    } catch {
      setSubmitError(copy.errorMessage);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-xl bg-surface-container-low border border-outline-variant/40 p-8 sm:p-10 flex flex-col items-start gap-5"
      >
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-high border border-outline-variant/40 text-secondary">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <h2 className="font-serif text-3xl font-normal text-on-surface">{copy.successTitle}</h2>
        <p className="font-sans text-base text-on-surface-variant leading-relaxed">
          {copy.successMessage}
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="atelier-pressable px-5 py-2.5 rounded-lg bg-surface-container-high border border-outline-variant/40 text-on-surface hover:border-primary/50 hover:text-primary font-mono text-xs tracking-wide transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {copy.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        void handleSubmit(event);
      }}
      noValidate
      className="rounded-xl bg-surface-container-low border border-outline-variant/40 p-6 sm:p-8 flex flex-col gap-6"
    >
      <input
        id="contact-website"
        name="website"
        type="text"
        value={website}
        onChange={(event) => setWebsite(event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />

      <fieldset className="flex flex-col gap-3">
        <legend className="font-mono text-xs uppercase tracking-widest text-outline pb-2">
          {copy.topicLabel}
        </legend>
        <div className="flex flex-wrap gap-2">
          {CONTACT_TOPICS.map((item) => {
            const active = topic === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                disabled={submitting}
                onClick={() => setTopic(item)}
                className={
                  active
                    ? 'atelier-pressable px-3.5 py-2 rounded-lg bg-primary-container text-on-primary-container font-mono text-xs font-medium tracking-wide cursor-pointer disabled:opacity-60'
                    : 'atelier-pressable px-3.5 py-2 rounded-lg bg-surface-container-high border border-outline-variant/40 text-on-surface-variant hover:text-on-surface hover:border-primary/50 font-mono text-xs tracking-wide cursor-pointer disabled:opacity-60'
                }
              >
                {copy.topics[item]}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-name"
            className="font-mono text-xs uppercase tracking-wider text-on-surface-variant"
          >
            {copy.nameLabel}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            disabled={submitting}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={copy.namePlaceholder}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={describedBy(fieldErrors.name, 'contact-name-error')}
            className="px-4 py-3 rounded-lg bg-surface-container text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:border-primary font-sans text-sm disabled:opacity-60"
          />
          {fieldErrors.name ? (
            <p id="contact-name-error" className="font-mono text-xs text-primary">
              {copy.validationErrors.name}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-email"
            className="font-mono text-xs uppercase tracking-wider text-on-surface-variant"
          >
            {copy.emailLabel}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            disabled={submitting}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={copy.emailPlaceholder}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={describedBy(fieldErrors.email, 'contact-email-error')}
            className="px-4 py-3 rounded-lg bg-surface-container text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:border-primary font-sans text-sm disabled:opacity-60"
          />
          {fieldErrors.email ? (
            <p id="contact-email-error" className="font-mono text-xs text-primary">
              {copy.validationErrors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-message"
          className="font-mono text-xs uppercase tracking-wider text-on-surface-variant"
        >
          {copy.messageLabel}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          disabled={submitting}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={copy.messagePlaceholder}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={describedBy(fieldErrors.message, 'contact-message-error')}
          className="px-4 py-3 rounded-lg bg-surface-container text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:border-primary font-sans text-sm leading-relaxed resize-y disabled:opacity-60"
        />
        {fieldErrors.message ? (
          <p id="contact-message-error" className="font-mono text-xs text-primary">
            {copy.validationErrors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-start gap-3">
          <input
            id="contact-privacy"
            name="privacyAccepted"
            type="checkbox"
            disabled={submitting}
            checked={privacyAccepted}
            onChange={(event) => setPrivacyAccepted(event.target.checked)}
            aria-invalid={Boolean(fieldErrors.privacyAccepted)}
            aria-describedby={describedBy(fieldErrors.privacyAccepted, 'contact-privacy-error')}
            className="mt-1 h-4 w-4 rounded border-outline-variant/40 bg-surface-container accent-primary-container cursor-pointer disabled:opacity-60"
          />
          <label
            htmlFor="contact-privacy"
            className="font-sans text-sm text-on-surface-variant leading-relaxed cursor-pointer mt-1"
          >
            {copy.privacyPrefix}{' '}
            <Link
              href={pathFor('privacy')}
              className="text-primary underline underline-offset-4 hover:text-primary-fixed"
            >
              {copy.privacyLinkLabel}
            </Link>
            .
          </label>
        </div>
        {fieldErrors.privacyAccepted ? (
          <p id="contact-privacy-error" className="font-mono text-xs text-primary">
            {copy.validationErrors.privacy}
          </p>
        ) : null}
      </div>

      {submitError !== '' ? (
        <div
          role="alert"
          className="rounded-lg bg-surface-container-high border border-primary/40 px-4 py-3 font-mono text-xs text-primary"
        >
          {submitError}
        </div>
      ) : null}

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="atelier-pressable w-full sm:w-auto px-6 py-3 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary font-mono text-xs font-medium uppercase tracking-wider cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {submitting ? copy.sending : copy.submit}
        </button>
      </div>
    </form>
  );
}
