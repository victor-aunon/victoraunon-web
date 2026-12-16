import type { Locale } from 'src/i18n/types';

export interface NewsletterSubscribeInput {
  readonly email: string;
  readonly locale?: string;
  readonly website?: string;
}

export interface ValidatedNewsletterInput {
  readonly email: string;
  readonly locale: Locale;
}

export type NewsletterErrorCode = 'INVALID_EMAIL' | 'PROVIDER_UNAVAILABLE' | 'PROVIDER_ERROR';

export type NewsletterValidationResult =
  | {
      readonly ok: true;
      readonly isBot: boolean;
      readonly value: ValidatedNewsletterInput;
    }
  | {
      readonly ok: false;
      readonly code: 'INVALID_EMAIL';
    };

export type NewsletterSubscribeResult =
  | {
      readonly status: 'subscribed';
      readonly alreadySubscribed: boolean;
    }
  | {
      readonly status: 'error';
      readonly code: NewsletterErrorCode;
    };
