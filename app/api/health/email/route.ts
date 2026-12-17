import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { env } from 'src/config/env';
import { checkEmailHealth } from 'src/features/newsletter/application/checkEmailHealth';
import {
  createResendHealthProbe,
  extractDomainFromAddress,
} from 'src/features/newsletter/infrastructure/resendHealthProbe';

const BEARER_PREFIX = 'Bearer ';

function isAuthorizedRequest(request: Request, expectedToken: string): boolean {
  if (expectedToken === '') {
    return false;
  }
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith(BEARER_PREFIX)) {
    return false;
  }
  const providedToken = authHeader.slice(BEARER_PREFIX.length);
  const expectedBuffer = Buffer.from(expectedToken, 'utf8');
  const providedBuffer = Buffer.from(providedToken, 'utf8');
  if (expectedBuffer.length !== providedBuffer.length) {
    return false;
  }
  return timingSafeEqual(expectedBuffer, providedBuffer);
}

function isEmailEnvConfigured(): boolean {
  return (
    env.RESEND_API_KEY !== '' &&
    env.RESEND_AUDIENCE_ID !== '' &&
    env.NEWSLETTER_FROM_EMAIL !== '' &&
    env.CONTACT_FROM_EMAIL !== '' &&
    env.CONTACT_TO_EMAIL !== ''
  );
}

export async function GET(request: Request): Promise<NextResponse> {
  if (!isAuthorizedRequest(request, env.HEALTH_CHECK_TOKEN)) {
    return NextResponse.json({ code: 'UNAUTHORIZED' }, { status: 401 });
  }

  const envConfigured = isEmailEnvConfigured();
  const expectedDomain = extractDomainFromAddress(
    env.NEWSLETTER_FROM_EMAIL || env.CONTACT_FROM_EMAIL,
  );
  const probe = createResendHealthProbe({
    apiKey: env.RESEND_API_KEY,
    audienceId: env.RESEND_AUDIENCE_ID,
    expectedDomain,
  });

  const report = await checkEmailHealth(envConfigured, probe);
  const status = report.status === 'ok' ? 200 : 503;

  return NextResponse.json(report, { status });
}
