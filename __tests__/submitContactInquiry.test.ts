import { describe, expect, it, vi } from 'vite-plus/test';
import type { ContactEmailGateway } from 'src/features/contact/application/contactEmailGateway';
import { submitContactInquiry } from 'src/features/contact/application/submitContactInquiry';
import type { ContactSubmissionInput } from 'src/features/contact/domain/contactTypes';

const NOW_MS = 1_700_000_020_000;

function makeGateway() {
  const sendContactInquiry = vi.fn().mockResolvedValue(undefined);
  const gateway: ContactEmailGateway = { sendContactInquiry };
  return { gateway, sendContactInquiry };
}

function makeInput(overrides: Partial<ContactSubmissionInput> = {}): ContactSubmissionInput {
  return {
    name: '  Grace Hopper  ',
    email: '  Grace@Navy.MIL  ',
    topic: 'product',
    message: '  Let us talk about building resilient compiler tooling.  ',
    privacyAccepted: true,
    startedAt: NOW_MS - 4000,
    locale: 'en',
    ...overrides,
  };
}

describe('submitContactInquiry use case', () => {
  it('validates input, calls gateway with normalized payload, and returns sent', async () => {
    const { gateway, sendContactInquiry } = makeGateway();

    const result = await submitContactInquiry(makeInput(), gateway, NOW_MS);

    expect(result).toEqual({ status: 'sent' });
    expect(sendContactInquiry).toHaveBeenCalledTimes(1);
    expect(sendContactInquiry).toHaveBeenCalledWith({
      name: 'Grace Hopper',
      email: 'grace@navy.mil',
      topic: 'product',
      message: 'Let us talk about building resilient compiler tooling.',
      locale: 'en',
    });
  });

  it('returns validation error with field map without calling gateway', async () => {
    const { gateway, sendContactInquiry } = makeGateway();

    const result = await submitContactInquiry(
      makeInput({
        name: 'G',
        email: 'bad',
        message: 'short',
        privacyAccepted: false,
      }),
      gateway,
      NOW_MS,
    );

    expect(result).toEqual({
      status: 'error',
      code: 'VALIDATION_ERROR',
      fields: {
        name: 'INVALID_NAME',
        email: 'INVALID_EMAIL',
        message: 'INVALID_MESSAGE',
        privacyAccepted: 'PRIVACY_REQUIRED',
      },
    });
    expect(sendContactInquiry).not.toHaveBeenCalled();
  });

  it('returns sent silently for honeypot bot submissions without calling gateway', async () => {
    const { gateway, sendContactInquiry } = makeGateway();

    const result = await submitContactInquiry(
      makeInput({ website: 'https://bot.invalid' }),
      gateway,
      NOW_MS,
    );

    expect(result).toEqual({ status: 'sent' });
    expect(sendContactInquiry).not.toHaveBeenCalled();
  });

  it('returns sent silently for too-fast bot submissions without calling gateway', async () => {
    const { gateway, sendContactInquiry } = makeGateway();

    const result = await submitContactInquiry(
      makeInput({ startedAt: NOW_MS - 500 }),
      gateway,
      NOW_MS,
    );

    expect(result).toEqual({ status: 'sent' });
    expect(sendContactInquiry).not.toHaveBeenCalled();
  });

  it('catches gateway failures and returns PROVIDER_ERROR', async () => {
    const { gateway, sendContactInquiry } = makeGateway();
    sendContactInquiry.mockRejectedValue(new Error('Resend unavailable'));

    const result = await submitContactInquiry(makeInput(), gateway, NOW_MS);

    expect(result).toEqual({
      status: 'error',
      code: 'PROVIDER_ERROR',
    });
  });
});
