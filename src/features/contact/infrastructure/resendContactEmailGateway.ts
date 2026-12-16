import { Resend } from 'resend';
import type { ContactEmailGateway } from '../application/contactEmailGateway';
import type { ContactTopic, ValidatedContactInput } from '../domain/contactTypes';

export interface ResendContactConfig {
  readonly apiKey: string;
  readonly fromEmail: string;
  readonly toEmail: string;
}

const TOPIC_LABELS: Record<ContactTopic, string> = {
  architecture: 'Architecture',
  consulting: 'Consulting',
  product: 'Product',
  general: 'General',
};

const HTML_ESCAPE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char] ?? char);
}

function buildContactEmailHtml(input: ValidatedContactInput, topicLabel: string): string {
  const escapedName = escapeHtml(input.name);
  const escapedEmail = escapeHtml(input.email);
  const escapedMessage = escapeHtml(input.message).replace(/\r?\n/g, '<br />');

  return [
    `<p><strong>Name:</strong> ${escapedName}</p>`,
    `<p><strong>Email:</strong> ${escapedEmail}</p>`,
    `<p><strong>Topic:</strong> ${topicLabel}</p>`,
    `<p><strong>Locale:</strong> ${input.locale}</p>`,
    `<p><strong>Message:</strong><br />${escapedMessage}</p>`,
  ].join('');
}

export function createResendContactEmailGateway(config: ResendContactConfig): ContactEmailGateway {
  const client = new Resend(config.apiKey);

  return {
    async sendContactInquiry(input: ValidatedContactInput): Promise<void> {
      const topicLabel = TOPIC_LABELS[input.topic];
      const html = buildContactEmailHtml(input, topicLabel);

      const { error } = await client.emails.send({
        from: config.fromEmail,
        to: [config.toEmail],
        replyTo: input.email,
        subject: `[Atelier] ${topicLabel} — ${input.name}`,
        html,
      });

      if (error) {
        throw new Error(error.message);
      }
    },
  };
}
