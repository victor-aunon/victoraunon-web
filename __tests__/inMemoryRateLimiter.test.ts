import { describe, expect, it } from 'vite-plus/test';
import { createRateLimiter, extractClientIp } from 'src/core/infrastructure/inMemoryRateLimiter';

describe('src/core/infrastructure/inMemoryRateLimiter', () => {
  it('allows requests up to maxRequests and blocks subsequent ones with retryAfterSeconds', () => {
    let currentTime = 1_000;
    const limiter = createRateLimiter({
      maxRequests: 2,
      windowMs: 10_000,
      now: () => currentTime,
    });

    expect(limiter.consume('203.0.113.10')).toEqual({
      allowed: true,
      retryAfterSeconds: 0,
    });

    currentTime += 2_000;
    expect(limiter.consume('203.0.113.10')).toEqual({
      allowed: true,
      retryAfterSeconds: 0,
    });

    currentTime += 1_000;
    expect(limiter.consume('203.0.113.10')).toEqual({
      allowed: false,
      retryAfterSeconds: 7,
    });

    // Different keys maintain independent rate limit buckets
    expect(limiter.consume('198.51.100.5')).toEqual({
      allowed: true,
      retryAfterSeconds: 0,
    });
  });

  it('re-allows requests after windowMs elapses', () => {
    let currentTime = 5_000;
    const limiter = createRateLimiter({
      maxRequests: 2,
      windowMs: 60_000,
      now: () => currentTime,
    });

    expect(limiter.consume('client-a').allowed).toBe(true);
    currentTime += 10_000;
    expect(limiter.consume('client-a').allowed).toBe(true);
    expect(limiter.consume('client-a')).toEqual({
      allowed: false,
      retryAfterSeconds: 50,
    });

    // Advance so the first request (at t=5_000) expires at t=65_000
    currentTime = 65_000;
    expect(limiter.consume('client-a')).toEqual({
      allowed: true,
      retryAfterSeconds: 0,
    });
  });

  it('extracts client IP from x-forwarded-for, x-real-ip, or falls back to unknown', () => {
    const forwardedHeaders = new Headers({
      'x-forwarded-for': ' 203.0.113.195, 70.41.3.18, 150.172.238.178 ',
      'x-real-ip': '198.51.100.42',
    });
    expect(extractClientIp(forwardedHeaders)).toBe('203.0.113.195');

    const realIpHeaders = new Headers({
      'x-real-ip': ' 198.51.100.42 ',
    });
    expect(extractClientIp(realIpHeaders)).toBe('198.51.100.42');

    const emptyHeaders = new Headers({
      'x-forwarded-for': '   ',
      'x-real-ip': ' ',
    });
    expect(extractClientIp(emptyHeaders)).toBe('unknown');
    expect(extractClientIp(new Headers())).toBe('unknown');
  });
});
