import { describe, expect, it } from 'vite-plus/test';
import { CONTACT_TOPICS } from 'src/features/contact/domain/contactTypes';
import { validateContactInput } from 'src/features/contact/domain/contactValidation';

const NOW_MS = 1_700_000_010_000;

function makeValidInput(overrides: Record<string, unknown> = {}) {
  return {
    name: 'Ada Lovelace',
    email: 'Ada@Example.COM',
    topic: 'architecture',
    message: 'We need help designing a clean architecture for our platform.',
    privacyAccepted: true,
    startedAt: NOW_MS - 5000,
    locale: 'en',
    ...overrides,
  };
}

describe('contact domain validation', () => {
  it('exposes the supported contact topics', () => {
    expect(CONTACT_TOPICS).toEqual(['architecture', 'consulting', 'product', 'general']);
  });

  it('normalizes valid input and marks human submission as non-bot', () => {
    const result = validateContactInput(
      makeValidInput({
        name: '  Ada Lovelace  ',
        email: '  Ada.Lovelace@Example.COM  ',
        message: '  Hello from the workshop!  ',
        topic: 'consulting',
        locale: 'en',
      }),
      NOW_MS,
    );

    expect(result).toEqual({
      ok: true,
      isBot: false,
      value: {
        name: 'Ada Lovelace',
        email: 'ada.lovelace@example.com',
        topic: 'consulting',
        message: 'Hello from the workshop!',
        locale: 'en',
      },
    });
  });

  it('defaults unknown or missing topic to general and unknown locale to es', () => {
    const result = validateContactInput(
      makeValidInput({
        topic: 'unknown-topic',
        locale: 'fr',
      }),
      NOW_MS,
    );

    expect(result).toEqual({
      ok: true,
      isBot: false,
      value: expect.objectContaining({
        topic: 'general',
        locale: 'es',
      }),
    });
  });

  it('flags submission as bot when honeypot website field is non-empty', () => {
    const result = validateContactInput(
      makeValidInput({
        website: 'https://spam.example.com',
        name: 'x',
        email: 'not-an-email',
        message: 'short',
        privacyAccepted: false,
      }),
      NOW_MS,
    );

    expect(result).toEqual({
      ok: true,
      isBot: true,
      value: expect.objectContaining({
        name: 'x',
        email: 'not-an-email',
      }),
    });
  });

  it('flags submission as bot when submitted faster than 2000ms after startedAt', () => {
    const result = validateContactInput(
      makeValidInput({
        startedAt: NOW_MS - 1999,
      }),
      NOW_MS,
    );

    expect(result).toEqual({
      ok: true,
      isBot: true,
      value: expect.any(Object),
    });
  });

  it('accepts submission when elapsed time is exactly 2000ms', () => {
    const result = validateContactInput(
      makeValidInput({
        startedAt: NOW_MS - 2000,
      }),
      NOW_MS,
    );

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.isBot).toBe(false);
    }
  });

  it('ignores non-finite startedAt values for bot detection', () => {
    const result = validateContactInput(
      makeValidInput({
        startedAt: Number.NaN,
      }),
      NOW_MS,
    );

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.isBot).toBe(false);
    }
  });

  it('returns field errors when name, email, message, or privacyAccepted are invalid', () => {
    const result = validateContactInput(
      makeValidInput({
        name: 'A',
        email: 'invalid-email',
        message: 'Too short',
        privacyAccepted: false,
      }),
      NOW_MS,
    );

    expect(result).toEqual({
      ok: false,
      code: 'VALIDATION_ERROR',
      fields: {
        name: 'INVALID_NAME',
        email: 'INVALID_EMAIL',
        message: 'INVALID_MESSAGE',
        privacyAccepted: 'PRIVACY_REQUIRED',
      },
    });
  });

  it('rejects overly long name, email, and message', () => {
    const result = validateContactInput(
      makeValidInput({
        name: 'a'.repeat(101),
        email: `${'a'.repeat(245)}@example.com`,
        message: 'm'.repeat(4001),
      }),
      NOW_MS,
    );

    expect(result).toEqual({
      ok: false,
      code: 'VALIDATION_ERROR',
      fields: {
        name: 'INVALID_NAME',
        email: 'INVALID_EMAIL',
        message: 'INVALID_MESSAGE',
      },
    });
  });
});
