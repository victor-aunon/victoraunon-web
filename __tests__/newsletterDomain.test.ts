import { describe, expect, it } from 'vite-plus/test';
import { validateNewsletterInput } from 'src/features/newsletter/domain/newsletterValidation';

describe('validateNewsletterInput', () => {
  it('trims and lowercases a valid email and defaults locale to es', () => {
    const result = validateNewsletterInput({
      email: '  Atelier.User@Example.COM  ',
    });

    expect(result).toEqual({
      ok: true,
      isBot: false,
      value: {
        email: 'atelier.user@example.com',
        locale: 'es',
      },
    });
  });

  it('normalizes locale to en only when explicitly en and falls back to es otherwise', () => {
    expect(validateNewsletterInput({ email: 'reader@example.com', locale: 'en' })).toEqual({
      ok: true,
      isBot: false,
      value: { email: 'reader@example.com', locale: 'en' },
    });

    expect(validateNewsletterInput({ email: 'reader@example.com', locale: 'fr' })).toEqual({
      ok: true,
      isBot: false,
      value: { email: 'reader@example.com', locale: 'es' },
    });
  });

  it('flags non-empty honeypot website field as bot', () => {
    const result = validateNewsletterInput({
      email: 'bot@spam.example',
      locale: 'en',
      website: 'https://spam.example',
    });

    expect(result).toEqual({
      ok: true,
      isBot: true,
      value: {
        email: 'bot@spam.example',
        locale: 'en',
      },
    });
  });

  it('does not flag whitespace-only honeypot website field as bot', () => {
    const result = validateNewsletterInput({
      email: 'human@example.com',
      website: '   ',
    });

    expect(result).toEqual({
      ok: true,
      isBot: false,
      value: {
        email: 'human@example.com',
        locale: 'es',
      },
    });
  });

  it('rejects empty, malformed, and overly long emails', () => {
    expect(validateNewsletterInput({ email: '' })).toEqual({
      ok: false,
      code: 'INVALID_EMAIL',
    });

    expect(validateNewsletterInput({ email: '   ' })).toEqual({
      ok: false,
      code: 'INVALID_EMAIL',
    });

    expect(validateNewsletterInput({ email: 'not-an-email' })).toEqual({
      ok: false,
      code: 'INVALID_EMAIL',
    });

    expect(validateNewsletterInput({ email: 'user@domain.c' })).toEqual({
      ok: false,
      code: 'INVALID_EMAIL',
    });

    const tooLongLocal = 'a'.repeat(245);
    expect(validateNewsletterInput({ email: `${tooLongLocal}@example.com` })).toEqual({
      ok: false,
      code: 'INVALID_EMAIL',
    });
  });

  it('accepts an email at the 254 character boundary', () => {
    const localPart = 'a'.repeat(254 - '@example.com'.length);
    const email = `${localPart}@example.com`;
    expect(email.length).toBe(254);

    expect(validateNewsletterInput({ email })).toEqual({
      ok: true,
      isBot: false,
      value: { email, locale: 'es' },
    });
  });
});
