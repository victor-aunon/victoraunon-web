import { describe, expect, it } from 'vite-plus/test';
import { env, parseEnv } from 'src/config/env';

describe('src/config/env', () => {
  it('provides safe defaults when raw environment is empty', () => {
    const parsed = parseEnv({});
    expect(parsed).toEqual({
      APP_ENV: 'development',
      PORT: 3000,
      DISQUS_SHORTNAME: '',
      UMAMI_SCRIPT_URL: '',
      UMAMI_WEBSITE_ID: '',
      SERVICES_BOOKING_URL: '',
      WHATSAPP_NUMBER: '',
      RESEND_API_KEY: '',
      RESEND_AUDIENCE_ID: '',
      CONTACT_FROM_EMAIL: '',
      CONTACT_TO_EMAIL: '',
      NEWSLETTER_FROM_EMAIL: '',
      HEALTH_CHECK_TOKEN: '',
      IS_VERCEL: false,
    });
  });

  it('parses configured values, environments, and Vercel flag accurately', () => {
    const parsed = parseEnv({
      APP_ENV: 'production',
      PORT: '4100',
      REACT_APP_DISQUS_SHORTNAME: 'victoraunon',
      NEXT_PUBLIC_UMAMI_SCRIPT_URL: 'https://analytics.victoraunon.com/script.js',
      NEXT_PUBLIC_UMAMI_WEBSITE_ID: 'a50b66a1-f048-4996-a301-77597a0e9208',
      NEXT_PUBLIC_SERVICES_BOOKING_URL: 'https://cal.com/victoraunon/20min',
      NEXT_PUBLIC_WHATSAPP_NUMBER: '34600000000',
      RESEND_API_KEY: 're_test_123',
      RESEND_AUDIENCE_ID: 'aud_test_456',
      CONTACT_FROM_EMAIL: 'contacto@victoraunon.com',
      CONTACT_TO_EMAIL: 'victor@victoraunon.com',
      NEWSLETTER_FROM_EMAIL: 'newsletter@victoraunon.com',
      HEALTH_CHECK_TOKEN: 'health-secret-token',
      VERCEL: '1',
    });

    expect(parsed).toEqual({
      APP_ENV: 'production',
      PORT: 4100,
      DISQUS_SHORTNAME: 'victoraunon',
      UMAMI_SCRIPT_URL: 'https://analytics.victoraunon.com/script.js',
      UMAMI_WEBSITE_ID: 'a50b66a1-f048-4996-a301-77597a0e9208',
      SERVICES_BOOKING_URL: 'https://cal.com/victoraunon/20min',
      WHATSAPP_NUMBER: '34600000000',
      RESEND_API_KEY: 're_test_123',
      RESEND_AUDIENCE_ID: 'aud_test_456',
      CONTACT_FROM_EMAIL: 'contacto@victoraunon.com',
      CONTACT_TO_EMAIL: 'victor@victoraunon.com',
      NEWSLETTER_FROM_EMAIL: 'newsletter@victoraunon.com',
      HEALTH_CHECK_TOKEN: 'health-secret-token',
      IS_VERCEL: true,
    });
  });

  it('throws on out-of-range PORT values', () => {
    expect(() => parseEnv({ PORT: '70000' })).toThrow(/Invalid PORT/);
  });

  it('exports the singleton env object', () => {
    expect(env.PORT).toBeGreaterThanOrEqual(1);
    expect(typeof env.IS_VERCEL).toBe('boolean');
  });
});
