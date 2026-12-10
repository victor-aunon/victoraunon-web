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
      VERCEL: '1',
    });

    expect(parsed).toEqual({
      APP_ENV: 'production',
      PORT: 4100,
      FORM_ID: 'form-123',
      RECAPTCHA_SITE_KEY: 'site-key-abc',
      DISQUS_SHORTNAME: 'victoraunon',
      GOOGLE_TAG_ID: 'GTM-XXXX',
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
