import { Resend } from 'resend';
import type { EmailHealthProbe, EmailHealthProbeResult } from '../application/checkEmailHealth';

export interface ResendHealthProbeConfig {
  readonly apiKey: string;
  readonly audienceId: string;
  readonly expectedDomain: string;
}

interface ResendDomainRecord {
  readonly name?: string;
  readonly status?: string;
}

export function extractDomainFromAddress(fromEmail: string): string {
  const trimmed = fromEmail.trim();
  const angleMatch = /<([^>]+)>/.exec(trimmed);
  const address = (angleMatch ? angleMatch[1] : trimmed).trim();
  const atIndex = address.lastIndexOf('@');
  if (atIndex === -1 || atIndex === address.length - 1) {
    return '';
  }
  return address
    .slice(atIndex + 1)
    .trim()
    .toLowerCase();
}

function hasVerifiedDomain(
  domains: readonly ResendDomainRecord[] | undefined,
  expectedDomain: string,
): boolean {
  const normalizedExpected = expectedDomain.trim().toLowerCase();
  if (!normalizedExpected || !domains) {
    return false;
  }
  return domains.some(
    (domain) =>
      domain.name?.trim().toLowerCase() === normalizedExpected && domain.status === 'verified',
  );
}

async function checkDomainVerified(client: Resend, expectedDomain: string): Promise<boolean> {
  try {
    const response = await client.domains.list();
    if (response.error) {
      return false;
    }
    return hasVerifiedDomain(response.data?.data, expectedDomain);
  } catch {
    return false;
  }
}

async function checkAudienceFound(client: Resend, audienceId: string): Promise<boolean> {
  try {
    const response = await client.audiences.get(audienceId);
    return !response.error && Boolean(response.data?.id);
  } catch {
    return false;
  }
}

export function createResendHealthProbe(config: ResendHealthProbeConfig): EmailHealthProbe {
  const client = new Resend(config.apiKey);

  return {
    async check(): Promise<EmailHealthProbeResult> {
      const [domainVerified, audienceFound] = await Promise.all([
        checkDomainVerified(client, config.expectedDomain),
        checkAudienceFound(client, config.audienceId),
      ]);

      return { domainVerified, audienceFound };
    },
  };
}
