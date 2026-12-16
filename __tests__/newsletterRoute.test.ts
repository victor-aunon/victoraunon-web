import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';

const mockEnv = {
  RESEND_API_KEY: 're_test_key',
  RESEND_AUDIENCE_ID: 'aud_test_123',
  NEWSLETTER_FROM_EMAIL: 'Atelier <dispatch@victoraunon.com>',
};

const mockContactsCreate = vi.fn();
const mockEmailsSend = vi.fn();

vi.mock('src/config/env', () => ({
  get env() {
    return mockEnv;
  },
}));

vi.mock('resend', () => ({
  Resend: vi.fn().mockImplementation(function MockResend() {
    return {
      contacts: { create: mockContactsCreate },
      emails: { send: mockEmailsSend },
    };
  }),
}));

import { POST } from 'app/api/newsletter/route';

function buildRequest(body: unknown, ip: string): Request {
  return new Request('http://localhost/api/newsletter', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-forwarded-for': ip,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

describe('POST /api/newsletter', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockEnv.RESEND_API_KEY = 're_test_key';
    mockEnv.RESEND_AUDIENCE_ID = 'aud_test_123';
    mockEnv.NEWSLETTER_FROM_EMAIL = 'Atelier <dispatch@victoraunon.com>';
    mockContactsCreate.mockResolvedValue({ data: { id: 'contact_1' }, error: null });
    mockEmailsSend.mockResolvedValue({ data: { id: 'email_1' }, error: null });
  });

  it('returns 201 and sends welcome email for a new valid subscriber', async () => {
    const response = await POST(
      buildRequest({ email: 'atelier@example.com', locale: 'es' }, '198.51.100.1'),
    );

    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({
      status: 'subscribed',
      alreadySubscribed: false,
    });
    expect(mockContactsCreate).toHaveBeenCalledWith({
      audienceId: 'aud_test_123',
      email: 'atelier@example.com',
      unsubscribed: false,
    });
    expect(mockEmailsSend).toHaveBeenCalledTimes(1);
  });

  it('treats case-insensitive already exists error from Resend as alreadySubscribed true', async () => {
    mockContactsCreate.mockResolvedValue({
      data: null,
      error: { message: 'Contact Already Exists in audience' },
    });

    const response = await POST(
      buildRequest({ email: 'repeat@example.com', locale: 'en' }, '198.51.100.2'),
    );

    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({
      status: 'subscribed',
      alreadySubscribed: true,
    });
    expect(mockEmailsSend).not.toHaveBeenCalled();
  });

  it('returns 400 on invalid JSON body', async () => {
    const response = await POST(buildRequest('{not-valid-json', '198.51.100.3'));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ code: 'INVALID_EMAIL' });
  });

  it('returns 400 on invalid email', async () => {
    const response = await POST(buildRequest({ email: 'invalid' }, '198.51.100.4'));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ code: 'INVALID_EMAIL' });
  });

  it('returns 503 when Resend configuration is missing', async () => {
    mockEnv.RESEND_API_KEY = '';

    const response = await POST(
      buildRequest({ email: 'atelier@example.com', locale: 'en' }, '198.51.100.5'),
    );

    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ code: 'PROVIDER_UNAVAILABLE' });
  });

  it('returns 502 when Resend fails with an unexpected error', async () => {
    mockContactsCreate.mockResolvedValue({
      data: null,
      error: { message: 'Upstream gateway error' },
    });

    const response = await POST(
      buildRequest({ email: 'atelier@example.com', locale: 'en' }, '198.51.100.6'),
    );

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ code: 'PROVIDER_ERROR' });
  });

  it('returns 429 with Retry-After header after 5 requests from the same IP', async () => {
    const ip = '198.51.100.99';
    for (let i = 0; i < 5; i += 1) {
      const okRes = await POST(buildRequest({ email: `user${i}@example.com` }, ip));
      expect(okRes.status).toBe(201);
    }

    const limitedRes = await POST(buildRequest({ email: 'user6@example.com' }, ip));

    expect(limitedRes.status).toBe(429);
    expect(Number(limitedRes.headers.get('Retry-After'))).toBeGreaterThan(0);
    expect(await limitedRes.json()).toEqual({ code: 'RATE_LIMITED' });
  });
});
