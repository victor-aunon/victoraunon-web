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

function renderMetadataRow(label: string, valueHtml: string): string {
  return [
    '<tr>',
    `<td style="padding:6px 12px 6px 0;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#ffcd8b;vertical-align:top;white-space:nowrap;">${label}</td>`,
    `<td style="padding:6px 0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;font-size:14px;color:#e2e2e8;vertical-align:top;">${valueHtml}</td>`,
    '</tr>',
  ].join('');
}

function buildContactEmailHtml(input: ValidatedContactInput, topicLabel: string): string {
  const escapedName = escapeHtml(input.name);
  const escapedEmail = escapeHtml(input.email);
  const escapedMessage = escapeHtml(input.message).replace(/\r?\n/g, '<br />');
  const metadataRows = [
    renderMetadataRow('Name', escapedName),
    renderMetadataRow('Email', escapedEmail),
    renderMetadataRow('Topic', escapeHtml(topicLabel)),
    renderMetadataRow('Locale', escapeHtml(input.locale)),
  ].join('');

  return [
    '<!DOCTYPE html>',
    '<html lang="en"><body style="margin:0;padding:0;background-color:#111317;">',
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#111317;padding:32px 16px;">',
    '<tr><td align="center">',
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#1a1c20;border:1px solid #4f4539;border-radius:12px;">',
    '<tr><td style="padding:32px 28px;">',
    '<p style="margin:0 0 12px 0;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#ffcd8b;">Atelier Digital · Contact Inquiry</p>',
    `<h1 style="margin:0 0 20px 0;font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:400;line-height:1.25;color:#e2e2e8;">${escapeHtml(topicLabel)} — ${escapedName}</h1>`,
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px 0;">${metadataRows}</table>`,
    '<div style="border-top:1px solid #4f4539;padding-top:20px;margin-bottom:24px;">',
    '<p style="margin:0 0 10px 0;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#ffcd8b;">Message</p>',
    `<p style="margin:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;font-size:15px;line-height:1.65;color:#d3c4b5;">${escapedMessage}</p>`,
    '</div>',
    '<div style="border-top:1px solid #4f4539;padding-top:18px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:12px;color:#d3c4b5;">',
    '<a href="https://victoraunon.com" style="color:#ffcd8b;text-decoration:none;">victoraunon.com &rarr;</a>',
    '</div>',
    '</td></tr></table>',
    '</td></tr></table>',
    '</body></html>',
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
