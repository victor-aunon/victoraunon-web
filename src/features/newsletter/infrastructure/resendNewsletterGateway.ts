import { Resend } from 'resend';
import type { Locale } from 'src/i18n/types';
import type { NewsletterGateway } from '../application/newsletterGateway';
import type { ValidatedNewsletterInput } from '../domain/newsletterTypes';

export interface ResendNewsletterConfig {
  readonly apiKey: string;
  readonly audienceId: string;
  readonly fromEmail: string;
}

interface WelcomeEmailCopy {
  readonly subject: string;
  readonly html: string;
}

function buildWelcomeEmail(locale: Locale): WelcomeEmailCopy {
  if (locale === 'en') {
    return {
      subject: 'Welcome to the Periodic Dispatch — Víctor Auñón',
      html: [
        '<p>Welcome to the workshop.</p>',
        '<p>You will receive new technical notes, code breakdowns, and reflections on independent software—no spam or promotional blasts.</p>',
        '<p>— Víctor Auñón</p>',
      ].join(''),
    };
  }

  return {
    subject: 'Bienvenido al Despacho Periódico — Víctor Auñón',
    html: [
      '<p>Bienvenido al taller.</p>',
      '<p>Recibirás nuevas notas técnicas, desgloses de código y reflexiones sobre software independiente. Sin spam ni boletines promocionales.</p>',
      '<p>— Víctor Auñón</p>',
    ].join(''),
  };
}

function isAlreadyExistsError(message: string): boolean {
  return message.toLowerCase().includes('already exists');
}

export function createResendNewsletterGateway(config: ResendNewsletterConfig): NewsletterGateway {
  const client = new Resend(config.apiKey);

  return {
    async addSubscriber(
      input: ValidatedNewsletterInput,
    ): Promise<{ readonly alreadySubscribed: boolean }> {
      const { error } = await client.contacts.create({
        audienceId: config.audienceId,
        email: input.email,
        unsubscribed: false,
      });

      if (error) {
        if (isAlreadyExistsError(error.message)) {
          return { alreadySubscribed: true };
        }
        throw new Error(error.message);
      }

      return { alreadySubscribed: false };
    },

    async sendWelcomeEmail(input: ValidatedNewsletterInput): Promise<void> {
      const { subject, html } = buildWelcomeEmail(input.locale);
      const { error } = await client.emails.send({
        from: config.fromEmail,
        to: [input.email],
        subject,
        html,
      });

      if (error) {
        throw new Error(error.message);
      }
    },
  };
}
