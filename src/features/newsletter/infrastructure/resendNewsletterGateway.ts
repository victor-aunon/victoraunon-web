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

interface WelcomeTemplateParams {
  readonly lang: Locale;
  readonly eyebrow: string;
  readonly heading: string;
  readonly lead: string;
  readonly detail: string;
  readonly signoff: string;
  readonly linkLabel: string;
}

function renderWelcomeHtml(params: WelcomeTemplateParams): string {
  return [
    '<!DOCTYPE html>',
    `<html lang="${params.lang}"><body style="margin:0;padding:0;background-color:#111317;">`,
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#111317;padding:32px 16px;">',
    '<tr><td align="center">',
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#1a1c20;border:1px solid #4f4539;border-radius:12px;">',
    '<tr><td style="padding:32px 28px;">',
    `<p style="margin:0 0 12px 0;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#ffcd8b;">${params.eyebrow}</p>`,
    `<h1 style="margin:0 0 20px 0;font-family:Georgia,'Times New Roman',serif;font-size:26px;font-weight:400;line-height:1.25;color:#e2e2e8;">${params.heading}</h1>`,
    `<p style="margin:0 0 16px 0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;font-size:15px;line-height:1.65;color:#d3c4b5;">${params.lead}</p>`,
    `<p style="margin:0 0 24px 0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;font-size:15px;line-height:1.65;color:#d3c4b5;">${params.detail}</p>`,
    `<p style="margin:0 0 24px 0;font-family:Georgia,'Times New Roman',serif;font-size:15px;color:#e2e2e8;">${params.signoff}</p>`,
    '<div style="border-top:1px solid #4f4539;padding-top:18px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:12px;color:#d3c4b5;">',
    `<a href="https://victoraunon.com" style="color:#ffcd8b;text-decoration:none;">${params.linkLabel} &rarr;</a>`,
    '</div>',
    '</td></tr></table>',
    '</td></tr></table>',
    '</body></html>',
  ].join('');
}

function buildWelcomeEmail(locale: Locale): WelcomeEmailCopy {
  if (locale === 'en') {
    return {
      subject: 'Welcome to the Periodic Dispatch — Víctor Auñón',
      html: renderWelcomeHtml({
        lang: 'en',
        eyebrow: 'Atelier Digital · Periodic Dispatch',
        heading: 'Welcome to the workshop.',
        lead: 'Thank you for subscribing to the Periodic Dispatch.',
        detail:
          'You will receive new technical notes, code breakdowns, and reflections on independent software—no spam or promotional blasts.',
        signoff: '— Víctor Auñón',
        linkLabel: 'Visit victoraunon.com',
      }),
    };
  }

  return {
    subject: 'Bienvenido al Despacho Periódico — Víctor Auñón',
    html: renderWelcomeHtml({
      lang: 'es',
      eyebrow: 'Atelier Digital · Despacho Periódico',
      heading: 'Bienvenido al taller.',
      lead: 'Gracias por suscribirte al Despacho Periódico.',
      detail:
        'Recibirás nuevas notas técnicas, desgloses de código y reflexiones sobre software independiente. Sin spam ni boletines promocionales.',
      signoff: '— Víctor Auñón',
      linkLabel: 'Visitar victoraunon.com',
    }),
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
