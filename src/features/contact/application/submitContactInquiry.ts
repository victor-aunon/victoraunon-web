import type { ContactSubmissionInput, ContactSubmissionResult } from '../domain/contactTypes';
import { validateContactInput } from '../domain/contactValidation';
import type { ContactEmailGateway } from './contactEmailGateway';

export async function submitContactInquiry(
  raw: ContactSubmissionInput,
  gateway: ContactEmailGateway,
  nowMs?: number,
): Promise<ContactSubmissionResult> {
  const validation = validateContactInput(raw, nowMs);
  if (!validation.ok) {
    return {
      status: 'error',
      code: validation.code,
      fields: validation.fields,
    };
  }

  if (validation.isBot) {
    return { status: 'sent' };
  }

  try {
    await gateway.sendContactInquiry(validation.value);
    return { status: 'sent' };
  } catch {
    return { status: 'error', code: 'PROVIDER_ERROR' };
  }
}
