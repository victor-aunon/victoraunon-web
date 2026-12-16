import type { ValidatedContactInput } from '../domain/contactTypes';

export interface ContactEmailGateway {
  sendContactInquiry(input: ValidatedContactInput): Promise<void>;
}
