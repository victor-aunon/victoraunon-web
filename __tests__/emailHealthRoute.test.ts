import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';

const mockEnv = {
  HEALTH_CHECK_TOKEN: 'super-secret-health-token',
  RESEND_API_KEY: 're_test_key',
  RESEND_AUDIENCE_ID: 'aud_test_123',
  NEWSLETTER_FROM_EMAIL: 'Atelier <dispatch@victoraunon.com>',
  CONTACT_FROM_EMAIL: 'Atelier <contacto@victoraunon.com>',
  CONTACT_TO_EMAIL: 'hola@victoraunon.com',
};

const mockDomainsList = vi.fn();
const mockAudiencesGet = vi.fn();
const mockEmailsSend = vi.fn();

vi.mock('src/config/env', () => ({
  get env() {
    return mockEnv;
  },
}));

vi.mock('resend', () => ({
  Resend: vi.fn().mockImplementation(function MockResend() {
    return {
      domains: { list: mockDomainsList },
      audiences: { get: mockAudiencesGet },
      emails: { send: mockEmailsSend },
    };
  }),
}));

import { GET } from 'app/api/health/email/route';
import { extractDomainFromAddress } from 'src/features/newsletter/infrastructure/resendHealthProbe';

function buildRequest(token?: string): Request {
  const headers: Record<string, string> = {};
  if (token !== undefined) {
    headers.authorization = `Bearer ${token}`;
  }
  return new Request('http://localhost/api/health/email', {
    method: 'GET',
    headers,
  });
}

describe('extractDomainFromAddress', () => {
  it('extracts domain from display-name and plain email addresses', () => {
    expect(extractDomainFromAddress('Atelier <dispatch@victoraunon.com>')).toBe('victoraunon.com');
    expect(extractDomainFromAddress('contacto@VICTORAUNON.COM')).toBe('victoraunon.com');
    expect(extractDomainFromAddress('invalid-address')).toBe('');
  });
});

describe('GET /api/health/email', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockEnv.HEALTH_CHECK_TOKEN = 'super-secret-health-token';
    mockEnv.RESEND_API_KEY = 're_test_key';
    mockEnv.RESEND_AUDIENCE_ID = 'aud_test_123';
    mockEnv.NEWSLETTER_FROM_EMAIL = 'Atelier <dispatch@victoraunon.com>';
    mockEnv.CONTACT_FROM_EMAIL = 'Atelier <contacto@victoraunon.com>';
    mockEnv.CONTACT_TO_EMAIL = 'hola@victoraunon.com';
    mockDomainsList.mockResolvedValue({
      data: {
        data: [{ id: 'dom_1', name: 'victoraunon.com', status: 'verified' }],
      },
      error: null,
    });
    mockAudiencesGet.mockResolvedValue({
      data: { id: 'aud_test_123', name: 'Atelier Subscribers' },
      error: null,
    });
  });

  it('returns 401 when Authorization header is missing or invalid', async () => {
    const missingRes = await GET(buildRequest());
    expect(missingRes.status).toBe(401);
    expect(await missingRes.json()).toEqual({ code: 'UNAUTHORIZED' });

    const wrongRes = await GET(buildRequest('wrong-token'));
    expect(wrongRes.status).toBe(401);
    expect(await wrongRes.json()).toEqual({ code: 'UNAUTHORIZED' });
  });

  it('returns 401 when HEALTH_CHECK_TOKEN is unconfigured', async () => {
    mockEnv.HEALTH_CHECK_TOKEN = '';

    const response = await GET(buildRequest(''));
    expect(response.status).toBe(401);
    expect(await response.json()).toEqual({ code: 'UNAUTHORIZED' });
  });

  it('returns 200 ok when domain is verified and audience is found without sending emails', async () => {
    const response = await GET(buildRequest('super-secret-health-token'));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      status: 'ok',
      checks: {
        envConfigured: true,
        domainVerified: true,
        audienceFound: true,
      },
    });
    expect(mockDomainsList).toHaveBeenCalledTimes(1);
    expect(mockAudiencesGet).toHaveBeenCalledWith('aud_test_123');
    expect(mockEmailsSend).not.toHaveBeenCalled();
  });

  it('returns 503 degraded when domain is not verified', async () => {
    mockDomainsList.mockResolvedValue({
      data: {
        data: [{ id: 'dom_1', name: 'victoraunon.com', status: 'pending' }],
      },
      error: null,
    });

    const response = await GET(buildRequest('super-secret-health-token'));

    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({
      status: 'degraded',
      checks: {
        envConfigured: true,
        domainVerified: false,
        audienceFound: true,
      },
    });
  });

  it('returns 503 degraded when audience is missing', async () => {
    mockAudiencesGet.mockResolvedValue({
      data: null,
      error: { message: 'Audience not found' },
    });

    const response = await GET(buildRequest('super-secret-health-token'));

    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({
      status: 'degraded',
      checks: {
        envConfigured: true,
        domainVerified: true,
        audienceFound: false,
      },
    });
  });

  it('returns 503 degraded when Resend env vars are missing', async () => {
    mockEnv.RESEND_API_KEY = '';

    const response = await GET(buildRequest('super-secret-health-token'));

    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({
      status: 'degraded',
      checks: {
        envConfigured: false,
        domainVerified: false,
        audienceFound: false,
      },
    });
    expect(mockDomainsList).not.toHaveBeenCalled();
    expect(mockAudiencesGet).not.toHaveBeenCalled();
  });
});
