import type { ValidatedNewsletterInput } from '../domain/newsletterTypes';

export interface NewsletterGateway {
  addSubscriber(input: ValidatedNewsletterInput): Promise<{ readonly alreadySubscribed: boolean }>;
  sendWelcomeEmail(input: ValidatedNewsletterInput): Promise<void>;
}
