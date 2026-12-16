export interface RateLimiterOptions {
  readonly maxRequests: number;
  readonly windowMs: number;
  readonly now?: () => number;
}

export interface RateLimitDecision {
  readonly allowed: boolean;
  readonly retryAfterSeconds: number;
}

export interface RateLimiter {
  consume(key: string): RateLimitDecision;
}

export function createRateLimiter(options: RateLimiterOptions): RateLimiter {
  const { maxRequests, windowMs, now = Date.now } = options;
  const buckets = new Map<string, number[]>();

  return {
    consume(key: string): RateLimitDecision {
      const currentTime = now();
      const windowStart = currentTime - windowMs;
      const existing = buckets.get(key) ?? [];
      const active = existing.filter((timestamp) => timestamp > windowStart);

      if (active.length >= maxRequests) {
        buckets.set(key, active);
        const oldest = active[0] ?? currentTime;
        const remainingMs = Math.max(0, oldest + windowMs - currentTime);
        return {
          allowed: false,
          retryAfterSeconds: Math.max(1, Math.ceil(remainingMs / 1000)),
        };
      }

      active.push(currentTime);
      buckets.set(key, active);
      return {
        allowed: true,
        retryAfterSeconds: 0,
      };
    },
  };
}

export function extractClientIp(headers: Headers): string {
  const forwardedFor = headers.get('x-forwarded-for');
  if (forwardedFor) {
    const firstIp = forwardedFor.split(',')[0]?.trim();
    if (firstIp) {
      return firstIp;
    }
  }

  const realIp = headers.get('x-real-ip')?.trim();
  if (realIp) {
    return realIp;
  }

  return 'unknown';
}
