import { describe, expect, it, vi } from 'vite-plus/test';
import type { NewsletterGateway } from 'src/features/newsletter/application/newsletterGateway';
import { subscribeToNewsletter } from 'src/features/newsletter/application/subscribeToNewsletter';

function createMockGateway() {
  const addSubscriber = vi.fn().mockResolvedValue({ alreadySubscribed: false });
  const sendWelcomeEmail = vi.fn().mockResolvedValue(undefined);
  const gateway: NewsletterGateway = {
    addSubscriber,
    sendWelcomeEmail,
  };
  return { gateway, addSubscriber, sendWelcomeEmail };
}

describe('subscribeToNewsletter', () => {
  it('returns INVALID_EMAIL and skips gateway for invalid email', async () => {
    const { gateway, addSubscriber, sendWelcomeEmail } = createMockGateway();

    const result = await subscribeToNewsletter({ email: 'bad-email' }, gateway);

    expect(result).toEqual({ status: 'error', code: 'INVALID_EMAIL' });
    expect(addSubscriber).not.toHaveBeenCalled();
    expect(sendWelcomeEmail).not.toHaveBeenCalled();
  });

  it('silently succeeds without calling gateway when honeypot is filled', async () => {
    const { gateway, addSubscriber, sendWelcomeEmail } = createMockGateway();

    const result = await subscribeToNewsletter(
      { email: 'bot@example.com', locale: 'en', website: 'https://bot.example' },
      gateway,
    );

    expect(result).toEqual({ status: 'subscribed', alreadySubscribed: false });
    expect(addSubscriber).not.toHaveBeenCalled();
    expect(sendWelcomeEmail).not.toHaveBeenCalled();
  });

  it('adds subscriber and sends welcome email for a new subscriber', async () => {
    const { gateway, addSubscriber, sendWelcomeEmail } = createMockGateway();

    const result = await subscribeToNewsletter(
      { email: '  Reader@Example.com ', locale: 'en' },
      gateway,
    );

    expect(result).toEqual({ status: 'subscribed', alreadySubscribed: false });
    expect(addSubscriber).toHaveBeenCalledWith({
      email: 'reader@example.com',
      locale: 'en',
    });
    expect(sendWelcomeEmail).toHaveBeenCalledWith({
      email: 'reader@example.com',
      locale: 'en',
    });
  });

  it('skips welcome email when subscriber already exists', async () => {
    const { gateway, addSubscriber, sendWelcomeEmail } = createMockGateway();
    addSubscriber.mockResolvedValue({ alreadySubscribed: true });

    const result = await subscribeToNewsletter({ email: 'existing@example.com' }, gateway);

    expect(result).toEqual({ status: 'subscribed', alreadySubscribed: true });
    expect(addSubscriber).toHaveBeenCalledTimes(1);
    expect(sendWelcomeEmail).not.toHaveBeenCalled();
  });

  it('returns PROVIDER_ERROR when addSubscriber throws', async () => {
    const { gateway, addSubscriber, sendWelcomeEmail } = createMockGateway();
    addSubscriber.mockRejectedValue(new Error('Resend API down'));

    const result = await subscribeToNewsletter({ email: 'reader@example.com' }, gateway);

    expect(result).toEqual({ status: 'error', code: 'PROVIDER_ERROR' });
    expect(sendWelcomeEmail).not.toHaveBeenCalled();
  });

  it('returns PROVIDER_ERROR when sendWelcomeEmail throws', async () => {
    const { gateway, sendWelcomeEmail } = createMockGateway();
    sendWelcomeEmail.mockRejectedValue(new Error('SMTP timeout'));

    const result = await subscribeToNewsletter({ email: 'reader@example.com' }, gateway);

    expect(result).toEqual({ status: 'error', code: 'PROVIDER_ERROR' });
  });
});
