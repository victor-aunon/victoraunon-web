export type RawEnv = Record<string, string | undefined>;

export interface Env {
  readonly APP_ENV: 'development' | 'test' | 'production';
  readonly PORT: number;
  readonly FORM_ID: string;
  readonly RECAPTCHA_SITE_KEY: string;
  readonly DISQUS_SHORTNAME: string;
  readonly GOOGLE_TAG_ID: string;
  readonly SERVICES_BOOKING_URL: string;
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
    FORM_ID: pick(source.REACT_APP_FORM_ID) ?? '',
    RECAPTCHA_SITE_KEY: pick(source.REACT_APP_RECAPTCHA_SITE_KEY) ?? '',
    DISQUS_SHORTNAME: pick(source.REACT_APP_DISQUS_SHORTNAME) ?? '',
    GOOGLE_TAG_ID: pick(source.REACT_APP_GOOGLE_TAG_ID) ?? '',
    SERVICES_BOOKING_URL:
      pick(source.NEXT_PUBLIC_SERVICES_BOOKING_URL, source.SERVICES_BOOKING_URL) ?? '',
    IS_VERCEL: Boolean(pick(source.VERCEL)),
  };
}

const rawNodeEnv: RawEnv =
  (globalThis as { process?: { env?: RawEnv } }).process?.env ?? process.env ?? {};

export const env: Env = parseEnv(rawNodeEnv) satisfies Env;
