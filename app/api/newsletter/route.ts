import { NextResponse } from 'next/server';
import { env } from 'src/config/env';
import { createRateLimiter, extractClientIp } from 'src/core/infrastructure/inMemoryRateLimiter';
import { subscribeToNewsletter } from 'src/features/newsletter/application/subscribeToNewsletter';
import type { NewsletterSubscribeInput } from 'src/features/newsletter/domain/newsletterTypes';
import { validateNewsletterInput } from 'src/features/newsletter/domain/newsletterValidation';
import { createResendNewsletterGateway } from 'src/features/newsletter/infrastructure/resendNewsletterGateway';

const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;

const newsletterRateLimiter = createRateLimiter({
  maxRequests: RATE_LIMIT_MAX_REQUESTS,
  windowMs: RATE_LIMIT_WINDOW_MS,
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

async function parseSubscribePayload(request: Request): Promise<NewsletterSubscribeInput | null> {
  try {
    const body: unknown = await request.json();
    if (!isRecord(body)) {
      return null;
    }
    return {
      email: typeof body.email === 'string' ? body.email : '',
      locale: typeof body.locale === 'string' ? body.locale : undefined,
      website: typeof body.website === 'string' ? body.website : undefined,
    };
  } catch {
    return null;
  }
}

function isProviderConfigured(): boolean {
  return (
    env.RESEND_API_KEY !== '' && env.RESEND_AUDIENCE_ID !== '' && env.NEWSLETTER_FROM_EMAIL !== ''
  );
}

export async function POST(request: Request): Promise<NextResponse> {
  const clientIp = extractClientIp(request.headers);
  const decision = newsletterRateLimiter.consume(clientIp);
  if (!decision.allowed) {
    return NextResponse.json(
      { code: 'RATE_LIMITED' },
      { status: 429, headers: { 'Retry-After': String(decision.retryAfterSeconds) } },
    );
  }

  const payload = await parseSubscribePayload(request);
  if (!payload || !validateNewsletterInput(payload).ok) {
    return NextResponse.json({ code: 'INVALID_EMAIL' }, { status: 400 });
  }

  if (!isProviderConfigured()) {
    return NextResponse.json({ code: 'PROVIDER_UNAVAILABLE' }, { status: 503 });
  }

  const gateway = createResendNewsletterGateway({
    apiKey: env.RESEND_API_KEY,
    audienceId: env.RESEND_AUDIENCE_ID,
    fromEmail: env.NEWSLETTER_FROM_EMAIL,
  });

  const result = await subscribeToNewsletter(payload, gateway);
  if (result.status === 'subscribed') {
    return NextResponse.json(
      { status: 'subscribed', alreadySubscribed: result.alreadySubscribed },
      { status: 201 },
    );
  }

  const status = result.code === 'INVALID_EMAIL' ? 400 : 502;
  return NextResponse.json({ code: result.code }, { status });
}
