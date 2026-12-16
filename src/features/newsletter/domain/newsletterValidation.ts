import type { Locale } from 'src/i18n/types';
import type { NewsletterSubscribeInput, NewsletterValidationResult } from './newsletterTypes';

const MAX_EMAIL_LENGTH = 254;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function normalizeLocale(locale?: string): Locale {
  return locale === 'en' ? 'en' : 'es';
}

export function validateNewsletterInput(raw: NewsletterSubscribeInput): NewsletterValidationResult {
  const email = typeof raw.email === 'string' ? raw.email.trim().toLowerCase() : '';
  const locale = normalizeLocale(raw.locale);
  const website = typeof raw.website === 'string' ? raw.website.trim() : '';

  if (website.length > 0) {
    return {
      ok: true,
      isBot: true,
      value: { email, locale },
    };
  }

  if (email.length === 0 || email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return {
      ok: false,
      code: 'INVALID_EMAIL',
    };
  }

  return {
    ok: true,
    isBot: false,
    value: { email, locale },
  };
}
