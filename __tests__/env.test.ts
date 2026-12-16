import { describe, expect, it } from 'vite-plus/test';
import { env, parseEnv } from 'src/config/env';

describe('src/config/env', () => {
  it('provides safe defaults when raw environment is empty', () => {
    const parsed = parseEnv({});
    expect(parsed).toEqual({
      APP_ENV: 'development',
      PORT: 3000,
      FORM_ID: '',
      RECAPTCHA_SITE_KEY: '',
      DISQUS_SHORTNAME: '',
      GOOGLE_TAG_ID: '',
      SERVICES_BOOKING_URL: '',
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
      REACT_APP_FORM_ID: 'form-123',
      REACT_APP_RECAPTCHA_SITE_KEY: 'site-key-abc',
      REACT_APP_DISQUS_SHORTNAME: 'victoraunon',
      REACT_APP_GOOGLE_TAG_ID: 'GTM-XXXX',
      NEXT_PUBLIC_SERVICES_BOOKING_URL: 'https://cal.com/victoraunon/20min',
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
      FORM_ID: 'form-123',
      RECAPTCHA_SITE_KEY: 'site-key-abc',
      DISQUS_SHORTNAME: 'victoraunon',
      GOOGLE_TAG_ID: 'GTM-XXXX',
      SERVICES_BOOKING_URL: 'https://cal.com/victoraunon/20min',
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
