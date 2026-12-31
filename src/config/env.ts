import 'server-only';

export type RawEnv = Record<string, string | undefined>;

export interface Env {
  readonly APP_ENV: 'development' | 'test' | 'production';
  readonly PORT: number;
  readonly DISQUS_SHORTNAME: string;
  readonly UMAMI_SCRIPT_URL: string;
  readonly UMAMI_WEBSITE_ID: string;
  readonly SERVICES_BOOKING_URL: string;
  readonly WHATSAPP_NUMBER: string;
  readonly RESEND_API_KEY: string;
  readonly RESEND_AUDIENCE_ID: string;
  readonly CONTACT_FROM_EMAIL: string;
  readonly CONTACT_TO_EMAIL: string;
  readonly NEWSLETTER_FROM_EMAIL: string;
  readonly HEALTH_CHECK_TOKEN: string;
  readonly IS_VERCEL: boolean;
}

function pick(...candidates: Array<string | undefined>): string | undefined {
  for (const candidate of candidates) {
    if (candidate !== undefined && candidate.trim() !== '') {
      return candidate;
    }
  }
  return undefined;
}

function pickString(...candidates: Array<string | undefined>): string {
  return pick(...candidates) ?? '';
}

function asPort(value: string | undefined): number {
  const parsed = Number(value ?? 3000);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error(`Invalid PORT: ${String(value)} (expected an integer between 1 and 65535)`);
  }
  return parsed;
}

function asAppEnv(value: string | undefined): Env['APP_ENV'] {
  if (value === 'test' || value === 'production') {
    return value;
  }
  return 'development';
}

export function parseEnv(source: RawEnv): Env {
  return {
    APP_ENV: asAppEnv(pick(source.APP_ENV, source.NODE_ENV)),
    PORT: asPort(pick(source.PORT)),
    DISQUS_SHORTNAME: pickString(source.REACT_APP_DISQUS_SHORTNAME),
    UMAMI_SCRIPT_URL: pickString(source.NEXT_PUBLIC_UMAMI_SCRIPT_URL, source.UMAMI_SCRIPT_URL),
    UMAMI_WEBSITE_ID: pickString(source.NEXT_PUBLIC_UMAMI_WEBSITE_ID, source.UMAMI_WEBSITE_ID),
    SERVICES_BOOKING_URL: pickString(
      source.NEXT_PUBLIC_SERVICES_BOOKING_URL,
      source.SERVICES_BOOKING_URL,
    ),
    WHATSAPP_NUMBER: pickString(source.NEXT_PUBLIC_WHATSAPP_NUMBER, source.WHATSAPP_NUMBER),
    RESEND_API_KEY: pickString(source.RESEND_API_KEY),
    RESEND_AUDIENCE_ID: pickString(source.RESEND_AUDIENCE_ID),
    CONTACT_FROM_EMAIL: pickString(source.CONTACT_FROM_EMAIL),
    CONTACT_TO_EMAIL: pickString(source.CONTACT_TO_EMAIL),
    NEWSLETTER_FROM_EMAIL: pickString(source.NEWSLETTER_FROM_EMAIL),
    HEALTH_CHECK_TOKEN: pickString(source.HEALTH_CHECK_TOKEN),
    IS_VERCEL: Boolean(pick(source.VERCEL)),
  };
}

const rawNodeEnv: RawEnv =
  (globalThis as { process?: { env?: RawEnv } }).process?.env ?? process.env ?? {};

export const env: Env = parseEnv(rawNodeEnv) satisfies Env;
