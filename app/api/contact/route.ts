import { NextResponse } from 'next/server';
import { env } from 'src/config/env';
import { createRateLimiter, extractClientIp } from 'src/core/infrastructure/inMemoryRateLimiter';
import { submitContactInquiry } from 'src/features/contact/application/submitContactInquiry';
import type { ContactSubmissionInput } from 'src/features/contact/domain/contactTypes';
import { validateContactInput } from 'src/features/contact/domain/contactValidation';
import { createResendContactEmailGateway } from 'src/features/contact/infrastructure/resendContactEmailGateway';

const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;

const contactRateLimiter = createRateLimiter({
  maxRequests: RATE_LIMIT_MAX_REQUESTS,
  windowMs: RATE_LIMIT_WINDOW_MS,
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function requiredString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function optionalString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

function optionalNumber(value: unknown): number | undefined {
  return typeof value === 'number' ? value : undefined;
}

async function parseContactPayload(request: Request): Promise<ContactSubmissionInput | null> {
  try {
    const body: unknown = await request.json();
    if (!isRecord(body)) {
      return null;
    }
    return {
      name: requiredString(body.name),
      email: requiredString(body.email),
      topic: optionalString(body.topic),
      message: requiredString(body.message),
      privacyAccepted: body.privacyAccepted === true,
      website: optionalString(body.website),
      startedAt: optionalNumber(body.startedAt),
      locale: optionalString(body.locale),
    };
  } catch {
    return null;
  }
}

function isProviderConfigured(): boolean {
  return env.RESEND_API_KEY !== '' && env.CONTACT_FROM_EMAIL !== '' && env.CONTACT_TO_EMAIL !== '';
}

export async function POST(request: Request): Promise<NextResponse> {
  const clientIp = extractClientIp(request.headers);
  const decision = contactRateLimiter.consume(clientIp);
  if (!decision.allowed) {
    return NextResponse.json(
      { code: 'RATE_LIMITED' },
      { status: 429, headers: { 'Retry-After': String(decision.retryAfterSeconds) } },
    );
  }

  const payload = await parseContactPayload(request);
  if (!payload) {
    return NextResponse.json({ code: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const nowMs = Date.now();
  const validation = validateContactInput(payload, nowMs);
  if (!validation.ok) {
    return NextResponse.json(
      { code: 'VALIDATION_ERROR', fields: validation.fields },
      { status: 400 },
    );
  }

  if (!isProviderConfigured()) {
    return NextResponse.json({ code: 'PROVIDER_UNAVAILABLE' }, { status: 503 });
  }

  const gateway = createResendContactEmailGateway({
    apiKey: env.RESEND_API_KEY,
    fromEmail: env.CONTACT_FROM_EMAIL,
    toEmail: env.CONTACT_TO_EMAIL,
  });

  const result = await submitContactInquiry(payload, gateway, nowMs);
  if (result.status === 'sent') {
    return NextResponse.json({ status: 'sent' }, { status: 200 });
  }

  if (result.code === 'VALIDATION_ERROR') {
    return NextResponse.json({ code: result.code, fields: result.fields }, { status: 400 });
  }

  return NextResponse.json({ code: result.code }, { status: 502 });
}
