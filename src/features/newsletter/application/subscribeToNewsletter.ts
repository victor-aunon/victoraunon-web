import type {
  NewsletterSubscribeInput,
  NewsletterSubscribeResult,
} from '../domain/newsletterTypes';
import { validateNewsletterInput } from '../domain/newsletterValidation';
import type { NewsletterGateway } from './newsletterGateway';

export async function subscribeToNewsletter(
  raw: NewsletterSubscribeInput,
  gateway: NewsletterGateway,
): Promise<NewsletterSubscribeResult> {
  const validation = validateNewsletterInput(raw);
  if (!validation.ok) {
    return { status: 'error', code: validation.code };
  }

  if (validation.isBot) {
    return { status: 'subscribed', alreadySubscribed: false };
  }

  try {
    const { alreadySubscribed } = await gateway.addSubscriber(validation.value);
    if (!alreadySubscribed) {
      await gateway.sendWelcomeEmail(validation.value);
    }
    return { status: 'subscribed', alreadySubscribed };
  } catch {
    return { status: 'error', code: 'PROVIDER_ERROR' };
  }
}
