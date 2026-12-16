import type { Locale } from 'src/i18n/types';
import {
  CONTACT_TOPICS,
  type ContactFieldErrors,
  type ContactSubmissionInput,
  type ContactTopic,
  type ContactValidationResult,
  type ValidatedContactInput,
} from './contactTypes';

const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 4000;
const MIN_FORM_ELAPSED_MS = 2000;

function normalizeLocale(locale?: string): Locale {
  return locale === 'en' ? 'en' : 'es';
}

function normalizeTopic(topic?: string): ContactTopic {
  if (typeof topic === 'string') {
    const trimmed = topic.trim();
    if ((CONTACT_TOPICS as readonly string[]).includes(trimmed)) {
      return trimmed as ContactTopic;
    }
  }
  return 'general';
}

function isBotSubmission(raw: ContactSubmissionInput, nowMs: number): boolean {
  const website = typeof raw.website === 'string' ? raw.website.trim() : '';
  if (website.length > 0) {
    return true;
  }

  if (typeof raw.startedAt === 'number' && Number.isFinite(raw.startedAt)) {
    return nowMs - raw.startedAt < MIN_FORM_ELAPSED_MS;
  }

  return false;
}

function isValidName(name: string): boolean {
  return name.length >= MIN_NAME_LENGTH && name.length <= MAX_NAME_LENGTH;
}

function isValidEmail(email: string): boolean {
  return email.length > 0 && email.length <= MAX_EMAIL_LENGTH && EMAIL_PATTERN.test(email);
}

function isValidMessage(message: string): boolean {
  return message.length >= MIN_MESSAGE_LENGTH && message.length <= MAX_MESSAGE_LENGTH;
}

function collectFieldErrors(
  value: ValidatedContactInput,
  privacyAccepted: unknown,
): ContactFieldErrors {
  const fields: {
    name?: 'INVALID_NAME';
    email?: 'INVALID_EMAIL';
    message?: 'INVALID_MESSAGE';
    privacyAccepted?: 'PRIVACY_REQUIRED';
  } = {};

  if (!isValidName(value.name)) {
    fields.name = 'INVALID_NAME';
  }
  if (!isValidEmail(value.email)) {
    fields.email = 'INVALID_EMAIL';
  }
  if (!isValidMessage(value.message)) {
    fields.message = 'INVALID_MESSAGE';
  }
  if (privacyAccepted !== true) {
    fields.privacyAccepted = 'PRIVACY_REQUIRED';
  }

  return fields;
}

export function validateContactInput(
  raw: ContactSubmissionInput,
  nowMs: number = Date.now(),
): ContactValidationResult {
  const value: ValidatedContactInput = {
    name: typeof raw.name === 'string' ? raw.name.trim() : '',
    email: typeof raw.email === 'string' ? raw.email.trim().toLowerCase() : '',
    topic: normalizeTopic(raw.topic),
    message: typeof raw.message === 'string' ? raw.message.trim() : '',
    locale: normalizeLocale(raw.locale),
  };

  if (isBotSubmission(raw, nowMs)) {
    return {
      ok: true,
      isBot: true,
      value,
    };
  }

  const fields = collectFieldErrors(value, raw.privacyAccepted);
  if (Object.keys(fields).length > 0) {
    return {
      ok: false,
      code: 'VALIDATION_ERROR',
      fields,
    };
  }

  return {
    ok: true,
    isBot: false,
    value,
  };
}
