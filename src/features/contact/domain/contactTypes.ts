import type { Locale } from 'src/i18n/types';

export const CONTACT_TOPICS = ['architecture', 'consulting', 'product', 'general'] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export interface ContactSubmissionInput {
  readonly name: string;
  readonly email: string;
  readonly topic?: string;
  readonly message: string;
  readonly privacyAccepted: boolean;
  readonly website?: string;
  readonly startedAt?: number;
  readonly locale?: string;
}

export interface ValidatedContactInput {
  readonly name: string;
  readonly email: string;
  readonly topic: ContactTopic;
  readonly message: string;
  readonly locale: Locale;
}

export interface ContactFieldErrors {
  readonly name?: 'INVALID_NAME';
  readonly email?: 'INVALID_EMAIL';
  readonly message?: 'INVALID_MESSAGE';
  readonly privacyAccepted?: 'PRIVACY_REQUIRED';
}

export type ContactErrorCode = 'VALIDATION_ERROR' | 'PROVIDER_UNAVAILABLE' | 'PROVIDER_ERROR';

export type ContactValidationResult =
  | {
      readonly ok: true;
      readonly isBot: boolean;
      readonly value: ValidatedContactInput;
    }
  | {
      readonly ok: false;
      readonly code: 'VALIDATION_ERROR';
      readonly fields: ContactFieldErrors;
    };

export type ContactSubmissionResult =
  | {
      readonly status: 'sent';
    }
  | {
      readonly status: 'error';
      readonly code: ContactErrorCode;
      readonly fields?: ContactFieldErrors;
    };
