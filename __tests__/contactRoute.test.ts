import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';

const mockEnv = {
  RESEND_API_KEY: 're_test_key',
  CONTACT_FROM_EMAIL: 'Atelier <contact@victoraunon.com>',
  CONTACT_TO_EMAIL: 'victor@victoraunon.com',
};

const mockEmailsSend = vi.fn();

vi.mock('src/config/env', () => ({
  get env() {
    return mockEnv;
  },
}));

vi.mock('resend', () => ({
  Resend: vi.fn().mockImplementation(function MockResend() {
    return {
      emails: { send: mockEmailsSend },
    };
  }),
}));

import { POST } from 'app/api/contact/route';

function makeValidPayload(overrides: Record<string, unknown> = {}) {
  return {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    topic: 'architecture',
    message: 'Looking to discuss a modular architecture for our core product.',
    privacyAccepted: true,
    startedAt: Date.now() - 5000,
    locale: 'en',
    ...overrides,
  };
}

function buildRequest(body: unknown, ip: string): Request {
  return new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-forwarded-for': ip,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

describe('POST /api/contact', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockEnv.RESEND_API_KEY = 're_test_key';
    mockEnv.CONTACT_FROM_EMAIL = 'Atelier <contact@victoraunon.com>';
    mockEnv.CONTACT_TO_EMAIL = 'victor@victoraunon.com';
    mockEmailsSend.mockResolvedValue({ data: { id: 'email_123' }, error: null });
  });

  it('returns 200 and sends escaped HTML email via Resend for valid submission', async () => {
    const response = await POST(
      buildRequest(
        makeValidPayload({
          name: 'Ada <script>alert(1)</script>',
          email: 'ada@example.com',
          topic: 'architecture',
          message: 'Line 1 & "quotes"\nLine 2 <b>bold</b> \'single\'',
        }),
        '203.0.113.1',
      ),
    );

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: 'sent' });
    expect(mockEmailsSend).toHaveBeenCalledTimes(1);

    const sentPayload = mockEmailsSend.mock.calls[0]?.[0] as {
      from: string;
      to: string[];
      replyTo: string;
      subject: string;
      html: string;
    };
    expect(sentPayload.from).toBe('Atelier <contact@victoraunon.com>');
    expect(sentPayload.to).toEqual(['victor@victoraunon.com']);
    expect(sentPayload.replyTo).toBe('ada@example.com');
    expect(sentPayload.subject).toBe('[Atelier] Architecture — Ada <script>alert(1)</script>');
    expect(sentPayload.html).toContain('Ada &lt;script&gt;alert(1)&lt;/script&gt;');
    expect(sentPayload.html).toContain(
      'Line 1 &amp; &quot;quotes&quot;<br />Line 2 &lt;b&gt;bold&lt;/b&gt; &#39;single&#39;',
    );
    expect(sentPayload.html).not.toContain('<script>');
  });

  it('returns 200 silently without calling Resend for bot submissions', async () => {
    const response = await POST(
      buildRequest(makeValidPayload({ website: 'https://spam.example' }), '203.0.113.2'),
    );

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: 'sent' });
    expect(mockEmailsSend).not.toHaveBeenCalled();
  });

  it('returns 400 on malformed JSON body', async () => {
    const response = await POST(buildRequest('{malformed-json', '203.0.113.3'));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ code: 'VALIDATION_ERROR' });
  });

  it('returns 400 with field errors when validation fails', async () => {
    const response = await POST(
      buildRequest(
        makeValidPayload({
          name: 'A',
          email: 'invalid',
          message: 'short',
          privacyAccepted: false,
        }),
        '203.0.113.4',
      ),
    );

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      code: 'VALIDATION_ERROR',
      fields: {
        name: 'INVALID_NAME',
        email: 'INVALID_EMAIL',
        message: 'INVALID_MESSAGE',
        privacyAccepted: 'PRIVACY_REQUIRED',
      },
    });
  });

  it('returns 503 when Resend configuration is missing', async () => {
    mockEnv.CONTACT_TO_EMAIL = '';

    const response = await POST(buildRequest(makeValidPayload(), '203.0.113.5'));

    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ code: 'PROVIDER_UNAVAILABLE' });
  });

  it('returns 502 when Resend returns an error', async () => {
    mockEmailsSend.mockResolvedValue({
      data: null,
      error: { message: 'Upstream mail provider failure' },
    });

    const response = await POST(buildRequest(makeValidPayload(), '203.0.113.6'));

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ code: 'PROVIDER_ERROR' });
  });

  it('returns 429 with Retry-After header after 5 requests from the same IP', async () => {
    const ip = '203.0.113.99';
    for (let i = 0; i < 5; i += 1) {
      const okRes = await POST(buildRequest(makeValidPayload({ email: `u${i}@example.com` }), ip));
      expect(okRes.status).toBe(200);
    }

    const limitedRes = await POST(buildRequest(makeValidPayload(), ip));

    expect(limitedRes.status).toBe(429);
    expect(Number(limitedRes.headers.get('Retry-After'))).toBeGreaterThan(0);
    expect(await limitedRes.json()).toEqual({ code: 'RATE_LIMITED' });
  });
});
