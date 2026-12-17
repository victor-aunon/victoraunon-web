# Newsletter & Editorial Contact Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a real newsletter subscription backend (connected to `PeriodicDispatch`) and replace the legacy `submit-form.com` + `reCAPTCHA` contact page with a full "Atelier Digital" editorial contact experience backed by our own Next.js Route Handlers and Resend.

**Architecture:** Both capabilities are implemented as independent Clean Architecture vertical slices (`src/features/newsletter/` and `src/features/contact/`) with pure domain validation, application use cases depending exclusively on provider-agnostic ports (`NewsletterGateway` and `ContactEmailGateway`), Resend infrastructure adapters, and thin Next.js App Router Route Handlers (`app/api/newsletter/route.ts` and `app/api/contact/route.ts`) protected by a shared in-memory sliding-window IP rate limiter and zero-cookie honeypot + fill-time anti-spam checks.

## Provider Decision & Alternatives (Tradeoffs)

| Provider | Capabilities | Pros | Tradeoffs |
| :--- | :--- | :--- | :--- |
| **Resend** *(Selected)* | Transactional (`emails.send`) + Subscriber Audiences (`contacts.create`) + Newsletter Broadcasts | Zero database required; first-class Next.js/Vercel DX; 3,000 emails/mo + 1,000 contacts free; automatic unsubscribe links in Broadcasts. | 1,000-contact free-tier cap; 1 verified domain on free tier. Vendor lock-in is fully mitigated by Clean Architecture ports. |
| **Brevo** | Transactional + CRM lists + Visual campaigns | 300 emails/day free, unlimited contacts, EU data residency. | Heavier marketing-oriented API; Brevo branding on free tier. |
| **AWS SES** | Raw email transport only | Lowest cost at massive scale (~$0.10/1,000 emails). | No subscriber list, unsubscribe management, or campaign UI — requires adding a database, SNS bounce/complaint handling, and manual AWS Sandbox exit. |

**Architecture Diagram:**

```mermaid
graph TD
    subgraph "UI Layer (Client & Server Components)"
        PD[PeriodicDispatch.tsx] -->|POST /api/newsletter| NR[app/api/newsletter/route.ts]
        ECV[EditorialContactView.tsx] --> CIF[ContactInquiryForm.tsx]
        CIF -->|POST /api/contact| CR[app/api/contact/route.ts]
    end

    subgraph "Core Infrastructure"
        RL[inMemoryRateLimiter.ts]
        ENV[src/config/env.ts]
    end

    subgraph "Newsletter Slice (src/features/newsletter)"
        NR --> RL
        NR --> STN[application/subscribeToNewsletter.ts]
        STN --> NV[domain/newsletterValidation.ts]
        STN --> NGP[application/newsletterGateway.ts Port]
        RNG[infrastructure/resendNewsletterGateway.ts] -.implements.-> NGP
        NR --> RNG
        RNG --> ENV
    end

    subgraph "Contact Slice (src/features/contact)"
        CR --> RL
        CR --> SCI[application/submitContactInquiry.ts]
        SCI --> CV[domain/contactValidation.ts]
        SCI --> CGP[application/contactEmailGateway.ts Port]
        RCG[infrastructure/resendContactEmailGateway.ts] -.implements.-> CGP
        CR --> RCG
        RCG --> ENV
    end

    RNG -->|contacts.create + emails.send| RESEND[(Resend API)]
    RCG -->|emails.send + replyTo| RESEND
```

**Tech Stack:** Next.js 16.1.1 (App Router Route Handlers), React 19, TypeScript 5.7, Tailwind CSS v4 (Atelier Digital semantic tokens), `resend` Node SDK, `lucide-react`, `vite-plus/test` + React Testing Library.

**Spec:** User request (2026-12-16) — real newsletter subscription via email service (Resend recommended, isolated via ports) + professional editorial Contact page replacing `submit-form.com` and `react-google-recaptcha`.

## Global Constraints

- Clean Architecture strictness enforced by `vite.config.ts` Oxlint rules: `domain` imports nothing from other layers; `application` imports only `domain`; `ui` and `app/**/*.tsx` NEVER import `infrastructure`.
- Function limits in non-UI files: max 50 lines per function, cyclomatic complexity <= 10, max nesting depth <= 3, max 4 parameters.
- Atomic Design: strictly ONE React component per file.
- Styling: ONLY semantic Atelier Digital Tailwind tokens (`bg-surface-container-low`, `text-on-surface`, `border-outline-variant/40`, `text-primary`, `bg-primary-container`, `text-on-primary-container`, `text-secondary`, etc.). Zero raw `zinc-*`/`indigo-*` colors and zero arbitrary `[...]` brackets.
- Environment variables: NEVER read `process.env` directly outside `src/config/env.ts`.
- Testing: import `describe`, `expect`, `it`, `vi` from `'vite-plus/test'` (never `'vitest'`).
- Package changes: use `npm install` / `npm uninstall` via terminal — NEVER edit `package.json` with file tools.
- Verification: run `vp test` and `vp check` (do NOT run `npm run build`).
- Commits: conventional commits only; NEVER include `Co-Authored-By` or AI attribution.

---

### Task 1: Install Resend SDK & Extend Centralized Env Configuration

**Files:**
- Modify: `src/config/env.ts`
- Modify: `.env.example`
- Test: `__tests__/env.test.ts`

**Interfaces:**
- Consumes: none
**Produces:** `Env` properties `RESEND_API_KEY`, `RESEND_AUDIENCE_ID`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `NEWSLETTER_FROM_EMAIL`, `HEALTH_CHECK_TOKEN` exported from `src/config/env.ts`

- [ ] **Step 1: Install `resend` package**

Run: `npm install resend`
Expected: `resend` added to `dependencies` in `package.json` and `node_modules/resend` present.

- [ ] **Step 2: Write the failing test in `__tests__/env.test.ts`**

Replace the contents of `__tests__/env.test.ts`:

```ts
import { describe, expect, it } from 'vite-plus/test';
import { env, parseEnv } from 'src/config/env';

describe('src/config/env', () => {
  it('provides safe defaults when raw environment is empty', () => {
    const parsed = parseEnv({});
    expect(parsed).toEqual({
      APP_ENV: 'development',
      PORT: 3000,
      DISQUS_SHORTNAME: '',
      GOOGLE_TAG_ID: '',
      SERVICES_BOOKING_URL: '',
      RESEND_API_KEY: '',
      RESEND_AUDIENCE_ID: '',
      CONTACT_FROM_EMAIL: '',
      CONTACT_TO_EMAIL: '',
      NEWSLETTER_FROM_EMAIL: '',
      HEALTH_CHECK_TOKEN: '',
      IS_VERCEL: false,
    });
  });

  it('parses configured values, email settings, and Vercel flag accurately', () => {
    const parsed = parseEnv({
      APP_ENV: 'production',
      PORT: '4100',
      REACT_APP_DISQUS_SHORTNAME: 'victoraunon',
      REACT_APP_GOOGLE_TAG_ID: 'GTM-XXXX',
      NEXT_PUBLIC_SERVICES_BOOKING_URL: 'https://cal.com/victoraunon/20min',
      RESEND_API_KEY: 're_test_123',
      RESEND_AUDIENCE_ID: 'aud_456',
      CONTACT_FROM_EMAIL: 'Atelier <no-reply@victoraunon.com>',
      CONTACT_TO_EMAIL: 'hola@victoraunon.com',
      NEWSLETTER_FROM_EMAIL: 'Víctor Auñón <despacho@victoraunon.com>',
      HEALTH_CHECK_TOKEN: 'health-secret-789',
      VERCEL: '1',
    });

    expect(parsed).toEqual({
      APP_ENV: 'production',
      PORT: 4100,
      DISQUS_SHORTNAME: 'victoraunon',
      GOOGLE_TAG_ID: 'GTM-XXXX',
      SERVICES_BOOKING_URL: 'https://cal.com/victoraunon/20min',
      RESEND_API_KEY: 're_test_123',
      RESEND_AUDIENCE_ID: 'aud_456',
      CONTACT_FROM_EMAIL: 'Atelier <no-reply@victoraunon.com>',
      CONTACT_TO_EMAIL: 'hola@victoraunon.com',
      NEWSLETTER_FROM_EMAIL: 'Víctor Auñón <despacho@victoraunon.com>',
      HEALTH_CHECK_TOKEN: 'health-secret-789',
      IS_VERCEL: true,
    });
  });

  it('throws on out-of-range PORT values', () => {
    expect(() => parseEnv({ PORT: '70000' })).toThrow(/Invalid PORT/);
  });

  it('exports the singleton env object', () => {
    expect(env.PORT).toBeGreaterThanOrEqual(1);
    expect(typeof env.IS_VERCEL).toBe('boolean');
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npx vp test __tests__/env.test.ts`
Expected: FAIL — `parseEnv` still returns `FORM_ID` / `RECAPTCHA_SITE_KEY` and lacks `RESEND_*` fields.

- [ ] **Step 4: Update `src/config/env.ts` and `.env.example`**

Update `src/config/env.ts`:

```ts
export type RawEnv = Record<string, string | undefined>;

export interface Env {
  readonly APP_ENV: 'development' | 'test' | 'production';
  readonly PORT: number;
  readonly DISQUS_SHORTNAME: string;
  readonly GOOGLE_TAG_ID: string;
  readonly SERVICES_BOOKING_URL: string;
  readonly RESEND_API_KEY: string;
  readonly RESEND_AUDIENCE_ID: string;
  readonly CONTACT_FROM_EMAIL: string;
  readonly CONTACT_TO_EMAIL: string;
  readonly NEWSLETTER_FROM_EMAIL: string;
  readonly HEALTH_CHECK_TOKEN: string;
  readonly IS_VERCEL: boolean;
}

function pick(...candidates: Array<string | undefined>): string | undefined {
  for (const candidate of candidates) {
    if (candidate !== undefined && candidate.trim() !== '') {
      return candidate;
    }
  }
  return undefined;
}

function asPort(value: string | undefined): number {
  const parsed = Number(value ?? 3000);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error(`Invalid PORT: ${String(value)} (expected an integer between 1 and 65535)`);
  }
  return parsed;
}

function asAppEnv(value: string | undefined): Env['APP_ENV'] {
  if (value === 'test' || value === 'production') {
    return value;
  }
  return 'development';
}

export function parseEnv(source: RawEnv): Env {
  return {
    APP_ENV: asAppEnv(pick(source.APP_ENV, source.NODE_ENV)),
    PORT: asPort(pick(source.PORT)),
    DISQUS_SHORTNAME: pick(source.REACT_APP_DISQUS_SHORTNAME) ?? '',
    GOOGLE_TAG_ID: pick(source.REACT_APP_GOOGLE_TAG_ID) ?? '',
    SERVICES_BOOKING_URL:
      pick(source.NEXT_PUBLIC_SERVICES_BOOKING_URL, source.SERVICES_BOOKING_URL) ?? '',
    RESEND_API_KEY: pick(source.RESEND_API_KEY) ?? '',
    RESEND_AUDIENCE_ID: pick(source.RESEND_AUDIENCE_ID) ?? '',
    CONTACT_FROM_EMAIL: pick(source.CONTACT_FROM_EMAIL) ?? '',
    CONTACT_TO_EMAIL: pick(source.CONTACT_TO_EMAIL) ?? '',
    NEWSLETTER_FROM_EMAIL: pick(source.NEWSLETTER_FROM_EMAIL) ?? '',
    HEALTH_CHECK_TOKEN: pick(source.HEALTH_CHECK_TOKEN) ?? '',
    IS_VERCEL: Boolean(pick(source.VERCEL)),
  };
}

const rawNodeEnv: RawEnv =
  (globalThis as { process?: { env?: RawEnv } }).process?.env ?? process.env ?? {};

export const env: Env = parseEnv(rawNodeEnv) satisfies Env;
```

Update `.env.example`:

```dotenv
# Copy this file to .env.local and fill in your credentials.
REACT_APP_DISQUS_SHORTNAME=
REACT_APP_GOOGLE_TAG_ID=
NEXT_PUBLIC_SERVICES_BOOKING_URL=

# Email & Newsletter (Resend)
RESEND_API_KEY=
RESEND_AUDIENCE_ID=
CONTACT_FROM_EMAIL="Atelier Víctor Auñón <no-reply@victoraunon.com>"
CONTACT_TO_EMAIL="hola@victoraunon.com"
NEWSLETTER_FROM_EMAIL="Víctor Auñón <despacho@victoraunon.com>"
HEALTH_CHECK_TOKEN=
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npx vp test __tests__/env.test.ts`
Expected: PASS (4 tests).

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json src/config/env.ts .env.example __tests__/env.test.ts
git commit -m "feat(config): add Resend email and newsletter environment variables"
```

---

### Task 2: Shared In-Memory Sliding-Window Rate Limiter

**Files:**
- Create: `src/core/infrastructure/inMemoryRateLimiter.ts`
- Test: `__tests__/inMemoryRateLimiter.test.ts`

**Interfaces:**
- Consumes: none
- Produces: `createRateLimiter(options: RateLimiterOptions): RateLimiter` and `extractClientIp(headers: Headers): string`

- [ ] **Step 1: Write the failing test in `__tests__/inMemoryRateLimiter.test.ts`**

```ts
import { describe, expect, it } from 'vite-plus/test';
import { createRateLimiter, extractClientIp } from 'src/core/infrastructure/inMemoryRateLimiter';

describe('inMemoryRateLimiter', () => {
  it('allows requests within the limit and blocks once exceeded', () => {
    let now = 1_000;
    const limiter = createRateLimiter({ maxRequests: 2, windowMs: 60_000, now: () => now });

    expect(limiter.consume('203.0.113.10')).toEqual({ allowed: true, retryAfterSeconds: 0 });
    expect(limiter.consume('203.0.113.10')).toEqual({ allowed: true, retryAfterSeconds: 0 });

    const blocked = limiter.consume('203.0.113.10');
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBe(60);
  });

  it('allows requests again after the window elapses', () => {
    let now = 1_000;
    const limiter = createRateLimiter({ maxRequests: 1, windowMs: 10_000, now: () => now });

    expect(limiter.consume('198.51.100.2').allowed).toBe(true);
    expect(limiter.consume('198.51.100.2').allowed).toBe(false);

    now += 10_001;
    expect(limiter.consume('198.51.100.2').allowed).toBe(true);
  });

  it('extracts client IP from x-forwarded-for or x-real-ip headers', () => {
    const forwarded = new Headers({ 'x-forwarded-for': '203.0.113.5, 10.0.0.1' });
    expect(extractClientIp(forwarded)).toBe('203.0.113.5');

    const realIp = new Headers({ 'x-real-ip': '198.51.100.9' });
    expect(extractClientIp(realIp)).toBe('198.51.100.9');

    expect(extractClientIp(new Headers())).toBe('unknown');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vp test __tests__/inMemoryRateLimiter.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement `src/core/infrastructure/inMemoryRateLimiter.ts`**

```ts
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
  const buckets = new Map<string, number[]>();
  const getNow = options.now ?? (() => Date.now());

  return {
    consume(key: string): RateLimitDecision {
      const now = getNow();
      const windowStart = now - options.windowMs;
      const recent = (buckets.get(key) ?? []).filter((timestamp) => timestamp > windowStart);

      if (recent.length >= options.maxRequests) {
        const oldest = recent[0] ?? now;
        const retryAfterSeconds = Math.max(1, Math.ceil((oldest + options.windowMs - now) / 1000));
        buckets.set(key, recent);
        return { allowed: false, retryAfterSeconds };
      }

      recent.push(now);
      buckets.set(key, recent);
      return { allowed: true, retryAfterSeconds: 0 };
    },
  };
}

export function extractClientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) {
      return first;
    }
  }
  const realIp = headers.get('x-real-ip')?.trim();
  return realIp && realIp.length > 0 ? realIp : 'unknown';
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vp test __tests__/inMemoryRateLimiter.test.ts`
Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add src/core/infrastructure/inMemoryRateLimiter.ts __tests__/inMemoryRateLimiter.test.ts
git commit -m "feat(core): add sliding-window in-memory IP rate limiter"
```

---

### Task 3: Newsletter Slice — Domain Types & Validation

**Files:**
- Create: `src/features/newsletter/domain/newsletterTypes.ts`
- Create: `src/features/newsletter/domain/newsletterValidation.ts`
- Test: `__tests__/newsletterDomain.test.ts`

**Interfaces:**
- Consumes: `Locale` from `src/i18n/types`
- Produces: `NewsletterSubscribeInput`, `ValidatedNewsletterInput`, `NewsletterErrorCode`, `NewsletterSubscribeResult`, `validateNewsletterInput(raw: NewsletterSubscribeInput)`

- [ ] **Step 1: Write the failing test in `__tests__/newsletterDomain.test.ts`**

```ts
import { describe, expect, it } from 'vite-plus/test';
import { validateNewsletterInput } from 'src/features/newsletter/domain/newsletterValidation';

describe('newsletterValidation', () => {
  it('normalizes valid email and defaults invalid locale to es', () => {
    const result = validateNewsletterInput({ email: '  Atelier@Example.COM  ', locale: 'fr' });
    expect(result).toEqual({
      ok: true,
      isBot: false,
      value: { email: 'atelier@example.com', locale: 'es' },
    });
  });

  it('preserves supported English locale', () => {
    const result = validateNewsletterInput({ email: 'dev@example.com', locale: 'en' });
    expect(result).toEqual({
      ok: true,
      isBot: false,
      value: { email: 'dev@example.com', locale: 'en' },
    });
  });

  it('rejects malformed or overly long email addresses', () => {
    expect(validateNewsletterInput({ email: 'not-an-email' })).toEqual({
      ok: false,
      code: 'INVALID_EMAIL',
    });
    expect(validateNewsletterInput({ email: `${'a'.repeat(250)}@example.com` })).toEqual({
      ok: false,
      code: 'INVALID_EMAIL',
    });
  });

  it('flags honeypot submissions as bot without failing validation', () => {
    const result = validateNewsletterInput({
      email: 'bot@spam.example',
      website: 'https://spam.example',
    });
    expect(result).toEqual({
      ok: true,
      isBot: true,
      value: { email: 'bot@spam.example', locale: 'es' },
    });
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vp test __tests__/newsletterDomain.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Create `newsletterTypes.ts` and `newsletterValidation.ts`**

Create `src/features/newsletter/domain/newsletterTypes.ts`:

```ts
import type { Locale } from 'src/i18n/types';

export interface NewsletterSubscribeInput {
  readonly email: string;
  readonly locale?: string;
  readonly website?: string;
}

export interface ValidatedNewsletterInput {
  readonly email: string;
  readonly locale: Locale;
}

export type NewsletterErrorCode =
  | 'INVALID_EMAIL'
  | 'PROVIDER_UNAVAILABLE'
  | 'PROVIDER_ERROR';

export type NewsletterValidationResult =
  | {
      readonly ok: true;
      readonly isBot: boolean;
      readonly value: ValidatedNewsletterInput;
    }
  | {
      readonly ok: false;
      readonly code: 'INVALID_EMAIL';
    };

export type NewsletterSubscribeResult =
  | {
      readonly status: 'subscribed';
      readonly alreadySubscribed: boolean;
    }
  | {
      readonly status: 'error';
      readonly code: NewsletterErrorCode;
    };
```

Create `src/features/newsletter/domain/newsletterValidation.ts`:

```ts
import type { Locale } from 'src/i18n/types';
import type {
  NewsletterSubscribeInput,
  NewsletterValidationResult,
} from './newsletterTypes';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL_LENGTH = 254;

function normalizeLocale(raw?: string): Locale {
  return raw === 'en' ? 'en' : 'es';
}

export function validateNewsletterInput(
  raw: NewsletterSubscribeInput,
): NewsletterValidationResult {
  const email = raw.email.trim().toLowerCase();
  const locale = normalizeLocale(raw.locale);
  const isBot = typeof raw.website === 'string' && raw.website.trim().length > 0;

  if (isBot) {
    return { ok: true, isBot: true, value: { email, locale } };
  }

  if (email.length === 0 || email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return { ok: false, code: 'INVALID_EMAIL' };
  }

  return { ok: true, isBot: false, value: { email, locale } };
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vp test __tests__/newsletterDomain.test.ts`
Expected: PASS (4 tests).

- [ ] **Step 5: Commit**

```bash
git add src/features/newsletter/domain/ __tests__/newsletterDomain.test.ts
git commit -m "feat(newsletter): add domain types and email validation"
```

---

### Task 4: Newsletter Slice — Application Port, Use Case, Resend Adapter & Route Handler

**Files:**
- Create: `src/features/newsletter/application/newsletterGateway.ts`
- Create: `src/features/newsletter/application/subscribeToNewsletter.ts`
- Create: `src/features/newsletter/infrastructure/resendNewsletterGateway.ts`
- Create: `app/api/newsletter/route.ts`
- Test: `__tests__/subscribeToNewsletter.test.ts`
- Test: `__tests__/newsletterRoute.test.ts`

**Interfaces:**
- Consumes: `validateNewsletterInput`, `env`, `createRateLimiter`, `extractClientIp`
- Produces: `POST /api/newsletter` accepting `{ email, locale, website? }` and returning `{ status: 'subscribed' }` (201) or `{ code }` (400 / 429 / 503 / 502)

- [ ] **Step 1: Write the failing use-case test in `__tests__/subscribeToNewsletter.test.ts`**

```ts
import { describe, expect, it, vi } from 'vite-plus/test';
import type { NewsletterGateway } from 'src/features/newsletter/application/newsletterGateway';
import { subscribeToNewsletter } from 'src/features/newsletter/application/subscribeToNewsletter';

describe('subscribeToNewsletter', () => {
  it('adds subscriber and sends welcome email for new valid email', async () => {
    const gateway: NewsletterGateway = {
      addSubscriber: vi.fn().mockResolvedValue({ alreadySubscribed: false }),
      sendWelcomeEmail: vi.fn().mockResolvedValue(undefined),
    };

    const result = await subscribeToNewsletter(
      { email: 'reader@example.com', locale: 'es' },
      gateway,
    );

    expect(result).toEqual({ status: 'subscribed', alreadySubscribed: false });
    expect(gateway.addSubscriber).toHaveBeenCalledWith({
      email: 'reader@example.com',
      locale: 'es',
    });
    expect(gateway.sendWelcomeEmail).toHaveBeenCalledWith({
      email: 'reader@example.com',
      locale: 'es',
    });
  });

  it('skips welcome email when subscriber already exists', async () => {
    const gateway: NewsletterGateway = {
      addSubscriber: vi.fn().mockResolvedValue({ alreadySubscribed: true }),
      sendWelcomeEmail: vi.fn().mockResolvedValue(undefined),
    };

    const result = await subscribeToNewsletter(
      { email: 'existing@example.com', locale: 'en' },
      gateway,
    );

    expect(result).toEqual({ status: 'subscribed', alreadySubscribed: true });
    expect(gateway.sendWelcomeEmail).not.toHaveBeenCalled();
  });

  it('silently returns subscribed without calling gateway when honeypot is filled', async () => {
    const gateway: NewsletterGateway = {
      addSubscriber: vi.fn(),
      sendWelcomeEmail: vi.fn(),
    };

    const result = await subscribeToNewsletter(
      { email: 'bot@example.com', website: 'http://spam.invalid' },
      gateway,
    );

    expect(result).toEqual({ status: 'subscribed', alreadySubscribed: false });
    expect(gateway.addSubscriber).not.toHaveBeenCalled();
  });

  it('returns PROVIDER_ERROR when gateway throws', async () => {
    const gateway: NewsletterGateway = {
      addSubscriber: vi.fn().mockRejectedValue(new Error('Resend down')),
      sendWelcomeEmail: vi.fn(),
    };

    const result = await subscribeToNewsletter({ email: 'reader@example.com' }, gateway);
    expect(result).toEqual({ status: 'error', code: 'PROVIDER_ERROR' });
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vp test __tests__/subscribeToNewsletter.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement application port and use case**

Create `src/features/newsletter/application/newsletterGateway.ts`:

```ts
import type { ValidatedNewsletterInput } from '../domain/newsletterTypes';

export interface AddSubscriberOutcome {
  readonly alreadySubscribed: boolean;
}

export interface NewsletterGateway {
  addSubscriber(input: ValidatedNewsletterInput): Promise<AddSubscriberOutcome>;
  sendWelcomeEmail(input: ValidatedNewsletterInput): Promise<void>;
}
```

Create `src/features/newsletter/application/subscribeToNewsletter.ts`:

```ts
import type {
  NewsletterSubscribeInput,
  NewsletterSubscribeResult,
} from '../domain/newsletterTypes';
import { validateNewsletterInput } from '../domain/newsletterValidation';
import type { NewsletterGateway } from './newsletterGateway';

export async function subscribeToNewsletter(
  raw: NewsletterSubscribeInput,
  gateway: NewsletterGateway,
): Promise<NewsletterSubscribeResult> {
  const validation = validateNewsletterInput(raw);
  if (!validation.ok) {
    return { status: 'error', code: validation.code };
  }

  if (validation.isBot) {
    return { status: 'subscribed', alreadySubscribed: false };
  }

  try {
    const outcome = await gateway.addSubscriber(validation.value);
    if (!outcome.alreadySubscribed) {
      await gateway.sendWelcomeEmail(validation.value);
    }
    return { status: 'subscribed', alreadySubscribed: outcome.alreadySubscribed };
  } catch {
    return { status: 'error', code: 'PROVIDER_ERROR' };
  }
}
```

- [ ] **Step 4: Run use-case test to verify it passes**

Run: `npx vp test __tests__/subscribeToNewsletter.test.ts`
Expected: PASS (4 tests).

- [ ] **Step 5: Create Resend infrastructure adapter `src/features/newsletter/infrastructure/resendNewsletterGateway.ts`**

```ts
import { Resend } from 'resend';
import type { Locale } from 'src/i18n/types';
import type {
  AddSubscriberOutcome,
  NewsletterGateway,
} from '../application/newsletterGateway';
import type { ValidatedNewsletterInput } from '../domain/newsletterTypes';

export interface ResendNewsletterConfig {
  readonly apiKey: string;
  readonly audienceId: string;
  readonly fromEmail: string;
}

function buildWelcomeContent(locale: Locale): { subject: string; html: string } {
  if (locale === 'en') {
    return {
      subject: 'Welcome to the Periodic Dispatch — Víctor Auñón',
      html: [
        '<p>Welcome to the workshop.</p>',
        '<p>You will receive new technical notes, architecture breakdowns, and independent software reflections directly in your inbox. No spam, ever.</p>',
        '<p>— Víctor Auñón</p>',
      ].join(''),
    };
  }

  return {
    subject: 'Bienvenido al Despacho Periódico — Víctor Auñón',
    html: [
      '<p>Bienvenido al taller.</p>',
      '<p>Recibirás nuevas notas técnicas, desgloses de arquitectura y reflexiones sobre software independiente directamente en tu correo. Sin spam.</p>',
      '<p>— Víctor Auñón</p>',
    ].join(''),
  };
}

export function createResendNewsletterGateway(
  config: ResendNewsletterConfig,
): NewsletterGateway {
  const client = new Resend(config.apiKey);

  return {
    async addSubscriber(input: ValidatedNewsletterInput): Promise<AddSubscriberOutcome> {
      const { error } = await client.contacts.create({
        audienceId: config.audienceId,
        email: input.email,
        unsubscribed: false,
      });

      if (!error) {
        return { alreadySubscribed: false };
      }

      const normalized = error.message.toLowerCase();
      if (normalized.includes('already exists')) {
        return { alreadySubscribed: true };
      }

      throw new Error(error.message);
    },

    async sendWelcomeEmail(input: ValidatedNewsletterInput): Promise<void> {
      const content = buildWelcomeContent(input.locale);
      const { error } = await client.emails.send({
        from: config.fromEmail,
        to: [input.email],
        subject: content.subject,
        html: content.html,
      });

      if (error) {
        throw new Error(error.message);
      }
    },
  };
}
```

- [ ] **Step 6: Create Route Handler `app/api/newsletter/route.ts` and its test `__tests__/newsletterRoute.test.ts`**

Create `app/api/newsletter/route.ts`:

```ts
import { NextResponse } from 'next/server';
import { env } from 'src/config/env';
import {
  createRateLimiter,
  extractClientIp,
} from 'src/core/infrastructure/inMemoryRateLimiter';
import { subscribeToNewsletter } from 'src/features/newsletter/application/subscribeToNewsletter';
import type { NewsletterSubscribeInput } from 'src/features/newsletter/domain/newsletterTypes';
import { createResendNewsletterGateway } from 'src/features/newsletter/infrastructure/resendNewsletterGateway';

const rateLimiter = createRateLimiter({ maxRequests: 5, windowMs: 15 * 60 * 1000 });

function isConfigured(): boolean {
  return (
    env.RESEND_API_KEY.length > 0 &&
    env.RESEND_AUDIENCE_ID.length > 0 &&
    env.NEWSLETTER_FROM_EMAIL.length > 0
  );
}

async function parseBody(request: Request): Promise<NewsletterSubscribeInput | null> {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    return {
      email: typeof body.email === 'string' ? body.email : '',
      locale: typeof body.locale === 'string' ? body.locale : undefined,
      website: typeof body.website === 'string' ? body.website : undefined,
    };
  } catch {
    return null;
  }
}

export async function POST(request: Request): Promise<NextResponse> {
  const decision = rateLimiter.consume(extractClientIp(request.headers));
  if (!decision.allowed) {
    return NextResponse.json(
      { code: 'RATE_LIMITED' },
      { status: 429, headers: { 'Retry-After': String(decision.retryAfterSeconds) } },
    );
  }

  const input = await parseBody(request);
  if (!input) {
    return NextResponse.json({ code: 'INVALID_EMAIL' }, { status: 400 });
  }

  if (!isConfigured()) {
    return NextResponse.json({ code: 'PROVIDER_UNAVAILABLE' }, { status: 503 });
  }

  const gateway = createResendNewsletterGateway({
    apiKey: env.RESEND_API_KEY,
    audienceId: env.RESEND_AUDIENCE_ID,
    fromEmail: env.NEWSLETTER_FROM_EMAIL,
  });

  const result = await subscribeToNewsletter(input, gateway);
  if (result.status === 'subscribed') {
    return NextResponse.json(result, { status: 201 });
  }

  const status = result.code === 'INVALID_EMAIL' ? 400 : 502;
  return NextResponse.json({ code: result.code }, { status });
}
```

Create `__tests__/newsletterRoute.test.ts`:

```ts
import { describe, expect, it, vi } from 'vite-plus/test';

vi.mock('src/config/env', () => ({
  env: {
    RESEND_API_KEY: 're_test_key',
    RESEND_AUDIENCE_ID: 'aud_123',
    NEWSLETTER_FROM_EMAIL: 'Víctor <despacho@victoraunon.com>',
  },
}));

const mockAddSubscriber = vi.fn();
const mockSendWelcomeEmail = vi.fn();

vi.mock('src/features/newsletter/infrastructure/resendNewsletterGateway', () => ({
  createResendNewsletterGateway: () => ({
    addSubscriber: mockAddSubscriber,
    sendWelcomeEmail: mockSendWelcomeEmail,
  }),
}));

import { POST } from 'app/api/newsletter/route';

describe('POST /api/newsletter', () => {
  it('returns 201 when subscription succeeds', async () => {
    mockAddSubscriber.mockResolvedValueOnce({ alreadySubscribed: false });
    mockSendWelcomeEmail.mockResolvedValueOnce(undefined);

    const request = new Request('http://localhost/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.50' },
      body: JSON.stringify({ email: 'reader@example.com', locale: 'es' }),
    });

    const response = await POST(request);
    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ status: 'subscribed', alreadySubscribed: false });
  });

  it('returns 400 for invalid email payloads', async () => {
    const request = new Request('http://localhost/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.51' },
      body: JSON.stringify({ email: 'bad-email', locale: 'en' }),
    });

    const response = await POST(request);
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ code: 'INVALID_EMAIL' });
  });
});
```

- [ ] **Step 7: Run tests to verify they pass**

Run: `npx vp test __tests__/subscribeToNewsletter.test.ts __tests__/newsletterRoute.test.ts`
Expected: PASS.

- [ ] **Step 8: Commit**

```bash
git add src/features/newsletter/ app/api/newsletter/route.ts __tests__/subscribeToNewsletter.test.ts __tests__/newsletterRoute.test.ts
git commit -m "feat(newsletter): add Resend gateway, use case, and POST /api/newsletter route"
```

---

### Task 5: Connect `PeriodicDispatch` UI to `/api/newsletter`

**Files:**
- Modify: `src/features/home/ui/PeriodicDispatch.tsx`
- Modify: `__tests__/EditorialHome.test.tsx`

**Interfaces:**
- Consumes: `POST /api/newsletter`, `useI18n` from `src/i18n/I18nProvider`
- Produces: Real newsletter subscription form with loading state, honeypot field, and accessible server error feedback

- [ ] **Step 1: Update `__tests__/EditorialHome.test.tsx` to assert real `/api/newsletter` POST call**

In `__tests__/EditorialHome.test.tsx`, replace the `validates and confirms periodic dispatch email submission` test (lines 81–94):

```ts
  it('validates and posts periodic dispatch email submission to /api/newsletter', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      status: 201,
      json: async () => ({ status: 'subscribed', alreadySubscribed: false }),
    } as Response);
    const user = userEvent.setup();
    render(<EditorialHome posts={samplePosts} />);

    await user.click(screen.getByRole('button', { name: 'Suscribirme' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/correo electrónico válido/i);
    expect(fetchSpy).not.toHaveBeenCalled();

    await user.type(screen.getByPlaceholderText('tu@correo.com'), 'atelier@example.com');
    await user.click(screen.getByRole('button', { name: 'Suscribirme' }));

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Suscripción confirmada. Bienvenido al taller.',
    );
    expect(fetchSpy).toHaveBeenCalledWith(
      '/api/newsletter',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    fetchSpy.mockRestore();
  });
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vp test __tests__/EditorialHome.test.tsx`
Expected: FAIL — `fetchSpy` not called because `PeriodicDispatch` still sets local state only.

- [ ] **Step 3: Update `src/features/home/ui/PeriodicDispatch.tsx`**

```tsx
'use client';

import { useState, type FormEvent, type JSX } from 'react';
import { useI18n } from 'src/i18n/I18nProvider';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function PeriodicDispatch(): JSX.Element {
  const { locale } = useI18n();
  const isEn = locale === 'en';
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setErrorMessage(
        isEn ? 'Please enter a valid email address.' : 'Introduce un correo electrónico válido.',
      );
      return;
    }

    setErrorMessage('');
    setSubmitting(true);

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed, locale, website }),
      });

      if (!response.ok) {
        setErrorMessage(
          response.status === 429
            ? isEn
              ? 'Too many attempts. Please try again in a few minutes.'
              : 'Demasiados intentos. Inténtalo de nuevo en unos minutos.'
            : isEn
              ? 'Could not complete your subscription. Please try again later.'
              : 'No se pudo completar la suscripción. Inténtalo de nuevo más tarde.',
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMessage(
        isEn
          ? 'Connection error. Please try again later.'
          : 'Error de conexión. Inténtalo de nuevo más tarde.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="despacho"
      className="p-6 md:p-8 rounded-xl bg-surface-container-low border border-outline-variant/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
    >
      <div className="flex flex-col gap-1 max-w-lg">
        <span className="font-mono text-xs text-outline uppercase tracking-wider">
          {isEn ? 'Periodic Dispatch' : 'Despacho Periódico'}
        </span>
        <h3 className="font-sans text-lg font-semibold text-on-surface">
          {isEn ? 'Notes & experiments in your inbox' : 'Notas y experimentos en tu correo'}
        </h3>
        <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
          {isEn
            ? 'Receive new technical notes, code breakdowns, and reflections on independent software. No spam or promotional blasts.'
            : 'Recibe nuevas notas técnicas, desgloses de código y reflexiones sobre software independiente. Sin spam ni boletines promocionales.'}
        </p>
      </div>

      {submitted ? (
        <p role="status" className="font-mono text-xs text-secondary">
          {isEn
            ? 'Subscription confirmed. Welcome to the workshop.'
            : 'Suscripción confirmada. Bienvenido al taller.'}
        </p>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2 w-full md:w-auto">
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="dispatch-website">Website</label>
            <input
              id="dispatch-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>
          <div className="flex w-full md:w-auto items-center gap-2">
            <label htmlFor="dispatch-email" className="sr-only">
              {isEn ? 'Email address' : 'Correo electrónico'}
            </label>
            <input
              id="dispatch-email"
              type="email"
              required
              disabled={submitting}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={isEn ? 'you@email.com' : 'tu@correo.com'}
              aria-invalid={errorMessage !== ''}
              className="px-3.5 py-2 rounded-lg bg-surface-container text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:border-primary/70 font-sans text-sm w-full sm:w-64 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={submitting}
              className="atelier-pressable px-4 py-2 rounded-lg bg-surface-container-high border border-outline-variant/50 text-primary hover:bg-surface-bright hover:border-primary/40 font-mono text-xs whitespace-nowrap cursor-pointer disabled:opacity-60"
            >
              {submitting
                ? isEn
                  ? 'Subscribing…'
                  : 'Suscribiendo…'
                : isEn
                  ? 'Subscribe'
                  : 'Suscribirme'}
            </button>
          </div>
          {errorMessage !== '' && (
            <p role="alert" className="font-mono text-xs text-primary">
              {errorMessage}
            </p>
          )}
        </form>
      )}
    </section>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vp test __tests__/EditorialHome.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/features/home/ui/PeriodicDispatch.tsx __tests__/EditorialHome.test.tsx
git commit -m "feat(home): connect PeriodicDispatch form to /api/newsletter"
```

---

### Task 6: Contact Slice — Domain Types & Validation

**Files:**
- Create: `src/features/contact/domain/contactTypes.ts`
- Create: `src/features/contact/domain/contactValidation.ts`
- Test: `__tests__/contactDomain.test.ts`

**Interfaces:**
- Consumes: `Locale` from `src/i18n/types`
- Produces: `ContactTopic`, `ContactSubmissionInput`, `ValidatedContactInput`, `ContactSubmissionResult`, `validateContactInput(raw, nowMs?)`

- [ ] **Step 1: Write the failing test in `__tests__/contactDomain.test.ts`**

```ts
import { describe, expect, it } from 'vite-plus/test';
import { validateContactInput } from 'src/features/contact/domain/contactValidation';

describe('contactValidation', () => {
  const validPayload = {
    name: '  Elena Martín  ',
    email: '  Elena@Startup.IO ',
    topic: 'architecture' as const,
    message: 'Necesitamos revisar la arquitectura frontend de nuestro producto SaaS.',
    privacyAccepted: true,
    startedAt: 10_000,
    locale: 'es',
  };

  it('normalizes and accepts a valid contact inquiry', () => {
    const result = validateContactInput(validPayload, 15_000);
    expect(result).toEqual({
      ok: true,
      isBot: false,
      value: {
        name: 'Elena Martín',
        email: 'elena@startup.io',
        topic: 'architecture',
        message: 'Necesitamos revisar la arquitectura frontend de nuestro producto SaaS.',
        locale: 'es',
      },
    });
  });

  it('flags honeypot or sub-2s submissions as bot', () => {
    expect(
      validateContactInput({ ...validPayload, website: 'https://spam.example' }, 15_000),
    ).toMatchObject({ ok: true, isBot: true });

    expect(validateContactInput(validPayload, 11_000)).toMatchObject({
      ok: true,
      isBot: true,
    });
  });

  it('returns field-level validation errors for invalid inputs', () => {
    expect(
      validateContactInput(
        {
          name: 'A',
          email: 'invalid',
          topic: 'general',
          message: 'short',
          privacyAccepted: false,
          startedAt: 10_000,
        },
        15_000,
      ),
    ).toEqual({
      ok: false,
      code: 'VALIDATION_ERROR',
      fields: {
        name: 'INVALID_NAME',
        email: 'INVALID_EMAIL',
        message: 'INVALID_MESSAGE',
        privacyAccepted: 'PRIVACY_REQUIRED',
      },
    });
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vp test __tests__/contactDomain.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Create `contactTypes.ts` and `contactValidation.ts`**

Create `src/features/contact/domain/contactTypes.ts`:

```ts
import type { Locale } from 'src/i18n/types';

export const CONTACT_TOPICS = ['architecture', 'consulting', 'product', 'general'] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export interface ContactSubmissionInput {
  readonly name: string;
  readonly email: string;
  readonly topic?: string;
  readonly message: string;
  readonly privacyAccepted: boolean;
  readonly website?: string;
  readonly startedAt?: number;
  readonly locale?: string;
}

export interface ValidatedContactInput {
  readonly name: string;
  readonly email: string;
  readonly topic: ContactTopic;
  readonly message: string;
  readonly locale: Locale;
}

export interface ContactFieldErrors {
  readonly name?: 'INVALID_NAME';
  readonly email?: 'INVALID_EMAIL';
  readonly message?: 'INVALID_MESSAGE';
  readonly privacyAccepted?: 'PRIVACY_REQUIRED';
}

export type ContactValidationResult =
  | {
      readonly ok: true;
      readonly isBot: boolean;
      readonly value: ValidatedContactInput;
    }
  | {
      readonly ok: false;
      readonly code: 'VALIDATION_ERROR';
      readonly fields: ContactFieldErrors;
    };

export type ContactSubmissionResult =
  | { readonly status: 'sent' }
  | {
      readonly status: 'error';
      readonly code: 'VALIDATION_ERROR' | 'PROVIDER_UNAVAILABLE' | 'PROVIDER_ERROR';
      readonly fields?: ContactFieldErrors;
    };
```

Create `src/features/contact/domain/contactValidation.ts`:

```ts
import type { Locale } from 'src/i18n/types';
import {
  CONTACT_TOPICS,
  type ContactFieldErrors,
  type ContactSubmissionInput,
  type ContactTopic,
  type ContactValidationResult,
} from './contactTypes';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_TIME_MS = 2_000;
const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 100;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 4_000;

function normalizeTopic(raw?: string): ContactTopic {
  if (raw && (CONTACT_TOPICS as readonly string[]).includes(raw)) {
    return raw as ContactTopic;
  }
  return 'general';
}

function normalizeLocale(raw?: string): Locale {
  return raw === 'en' ? 'en' : 'es';
}

function isLikelyBot(raw: ContactSubmissionInput, nowMs: number): boolean {
  if (typeof raw.website === 'string' && raw.website.trim().length > 0) {
    return true;
  }
  if (typeof raw.startedAt === 'number' && Number.isFinite(raw.startedAt)) {
    return nowMs - raw.startedAt < MIN_FILL_TIME_MS;
  }
  return false;
}

function collectFieldErrors(
  name: string,
  email: string,
  message: string,
  privacyAccepted: boolean,
): ContactFieldErrors {
  return {
    ...(name.length < MIN_NAME_LENGTH || name.length > MAX_NAME_LENGTH
      ? { name: 'INVALID_NAME' as const }
      : {}),
    ...(!EMAIL_PATTERN.test(email) || email.length > 254 ? { email: 'INVALID_EMAIL' as const } : {}),
    ...(message.length < MIN_MESSAGE_LENGTH || message.length > MAX_MESSAGE_LENGTH
      ? { message: 'INVALID_MESSAGE' as const }
      : {}),
    ...(!privacyAccepted ? { privacyAccepted: 'PRIVACY_REQUIRED' as const } : {}),
  };
}

export function validateContactInput(
  raw: ContactSubmissionInput,
  nowMs: number = Date.now(),
): ContactValidationResult {
  const name = raw.name.trim();
  const email = raw.email.trim().toLowerCase();
  const message = raw.message.trim();
  const topic = normalizeTopic(raw.topic);
  const locale = normalizeLocale(raw.locale);

  if (isLikelyBot(raw, nowMs)) {
    return { ok: true, isBot: true, value: { name, email, topic, message, locale } };
  }

  const fields = collectFieldErrors(name, email, message, raw.privacyAccepted);
  if (Object.keys(fields).length > 0) {
    return { ok: false, code: 'VALIDATION_ERROR', fields };
  }

  return { ok: true, isBot: false, value: { name, email, topic, message, locale } };
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vp test __tests__/contactDomain.test.ts`
Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add src/features/contact/domain/ __tests__/contactDomain.test.ts
git commit -m "feat(contact): add domain types and inquiry validation with anti-spam checks"
```

---

### Task 7: Contact Slice — Application Port, Use Case, Resend Adapter & Route Handler

**Files:**
- Create: `src/features/contact/application/contactEmailGateway.ts`
- Create: `src/features/contact/application/submitContactInquiry.ts`
- Create: `src/features/contact/infrastructure/resendContactEmailGateway.ts`
- Create: `app/api/contact/route.ts`
- Test: `__tests__/submitContactInquiry.test.ts`
- Test: `__tests__/contactRoute.test.ts`

**Interfaces:**
- Consumes: `validateContactInput`, `env`, `createRateLimiter`, `extractClientIp`
- Produces: `POST /api/contact` accepting `ContactSubmissionInput` and returning `{ status: 'sent' }` (200) or `{ code, fields? }` (400 / 429 / 503 / 502)

- [ ] **Step 1: Write the failing use-case test in `__tests__/submitContactInquiry.test.ts`**

```ts
import { describe, expect, it, vi } from 'vite-plus/test';
import type { ContactEmailGateway } from 'src/features/contact/application/contactEmailGateway';
import { submitContactInquiry } from 'src/features/contact/application/submitContactInquiry';

describe('submitContactInquiry', () => {
  const validInput = {
    name: 'Elena Martín',
    email: 'elena@startup.io',
    topic: 'consulting',
    message: 'Buscamos consultoría de rendimiento para Next.js.',
    privacyAccepted: true,
    startedAt: 1_000,
    locale: 'es',
  };

  it('sends inquiry through the gateway on valid input', async () => {
    const gateway: ContactEmailGateway = {
      sendContactInquiry: vi.fn().mockResolvedValue(undefined),
    };

    const result = await submitContactInquiry(validInput, gateway, 10_000);
    expect(result).toEqual({ status: 'sent' });
    expect(gateway.sendContactInquiry).toHaveBeenCalledWith({
      name: 'Elena Martín',
      email: 'elena@startup.io',
      topic: 'consulting',
      message: 'Buscamos consultoría de rendimiento para Next.js.',
      locale: 'es',
    });
  });

  it('silently accepts honeypot traffic without sending email', async () => {
    const gateway: ContactEmailGateway = {
      sendContactInquiry: vi.fn(),
    };

    const result = await submitContactInquiry(
      { ...validInput, website: 'https://bot.invalid' },
      gateway,
      10_000,
    );
    expect(result).toEqual({ status: 'sent' });
    expect(gateway.sendContactInquiry).not.toHaveBeenCalled();
  });

  it('returns PROVIDER_ERROR when gateway throws', async () => {
    const gateway: ContactEmailGateway = {
      sendContactInquiry: vi.fn().mockRejectedValue(new Error('Resend error')),
    };

    const result = await submitContactInquiry(validInput, gateway, 10_000);
    expect(result).toEqual({ status: 'error', code: 'PROVIDER_ERROR' });
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vp test __tests__/submitContactInquiry.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement port, use case, Resend adapter, and Route Handler**

Create `src/features/contact/application/contactEmailGateway.ts`:

```ts
import type { ValidatedContactInput } from '../domain/contactTypes';

export interface ContactEmailGateway {
  sendContactInquiry(input: ValidatedContactInput): Promise<void>;
}
```

Create `src/features/contact/application/submitContactInquiry.ts`:

```ts
import type {
  ContactSubmissionInput,
  ContactSubmissionResult,
} from '../domain/contactTypes';
import { validateContactInput } from '../domain/contactValidation';
import type { ContactEmailGateway } from './contactEmailGateway';

export async function submitContactInquiry(
  raw: ContactSubmissionInput,
  gateway: ContactEmailGateway,
  nowMs?: number,
): Promise<ContactSubmissionResult> {
  const validation = validateContactInput(raw, nowMs);
  if (!validation.ok) {
    return { status: 'error', code: validation.code, fields: validation.fields };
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
```

Create `src/features/contact/infrastructure/resendContactEmailGateway.ts`:

```ts
import { Resend } from 'resend';
import type { ContactEmailGateway } from '../application/contactEmailGateway';
import type { ContactTopic, ValidatedContactInput } from '../domain/contactTypes';

export interface ResendContactConfig {
  readonly apiKey: string;
  readonly fromEmail: string;
  readonly toEmail: string;
}

const TOPIC_LABELS: Record<ContactTopic, string> = {
  architecture: 'Arquitectura Frontend',
  consulting: 'Consultoría / Auditoría',
  product: 'Desarrollo de Producto',
  general: 'Consulta General',
};

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderInquiryHtml(input: ValidatedContactInput): string {
  const topicLabel = TOPIC_LABELS[input.topic];
  const safeName = escapeHtml(input.name);
  const safeEmail = escapeHtml(input.email);
  const safeMessage = escapeHtml(input.message).replaceAll('\n', '<br />');

  return [
    `<p><strong>Tema:</strong> ${topicLabel}</p>`,
    `<p><strong>Nombre:</strong> ${safeName}</p>`,
    `<p><strong>Email:</strong> ${safeEmail}</p>`,
    `<p><strong>Idioma:</strong> ${input.locale.toUpperCase()}</p>`,
    '<hr />',
    `<p>${safeMessage}</p>`,
  ].join('');
}

export function createResendContactEmailGateway(
  config: ResendContactConfig,
): ContactEmailGateway {
  const client = new Resend(config.apiKey);

  return {
    async sendContactInquiry(input: ValidatedContactInput): Promise<void> {
      const topicLabel = TOPIC_LABELS[input.topic];
      const { error } = await client.emails.send({
        from: config.fromEmail,
        to: [config.toEmail],
        replyTo: input.email,
        subject: `[Atelier] ${topicLabel} — ${input.name}`,
        html: renderInquiryHtml(input),
      });

      if (error) {
        throw new Error(error.message);
      }
    },
  };
}
```

Create `app/api/contact/route.ts`:

```ts
import { NextResponse } from 'next/server';
import { env } from 'src/config/env';
import {
  createRateLimiter,
  extractClientIp,
} from 'src/core/infrastructure/inMemoryRateLimiter';
import { submitContactInquiry } from 'src/features/contact/application/submitContactInquiry';
import type { ContactSubmissionInput } from 'src/features/contact/domain/contactTypes';
import { createResendContactEmailGateway } from 'src/features/contact/infrastructure/resendContactEmailGateway';

const rateLimiter = createRateLimiter({ maxRequests: 5, windowMs: 15 * 60 * 1000 });

function isConfigured(): boolean {
  return (
    env.RESEND_API_KEY.length > 0 &&
    env.CONTACT_FROM_EMAIL.length > 0 &&
    env.CONTACT_TO_EMAIL.length > 0
  );
}

async function parseBody(request: Request): Promise<ContactSubmissionInput | null> {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    return {
      name: typeof body.name === 'string' ? body.name : '',
      email: typeof body.email === 'string' ? body.email : '',
      topic: typeof body.topic === 'string' ? body.topic : undefined,
      message: typeof body.message === 'string' ? body.message : '',
      privacyAccepted: body.privacyAccepted === true,
      website: typeof body.website === 'string' ? body.website : undefined,
      startedAt: typeof body.startedAt === 'number' ? body.startedAt : undefined,
      locale: typeof body.locale === 'string' ? body.locale : undefined,
    };
  } catch {
    return null;
  }
}

export async function POST(request: Request): Promise<NextResponse> {
  const decision = rateLimiter.consume(extractClientIp(request.headers));
  if (!decision.allowed) {
    return NextResponse.json(
      { code: 'RATE_LIMITED' },
      { status: 429, headers: { 'Retry-After': String(decision.retryAfterSeconds) } },
    );
  }

  const input = await parseBody(request);
  if (!input) {
    return NextResponse.json({ code: 'VALIDATION_ERROR' }, { status: 400 });
  }

  if (!isConfigured()) {
    return NextResponse.json({ code: 'PROVIDER_UNAVAILABLE' }, { status: 503 });
  }

  const gateway = createResendContactEmailGateway({
    apiKey: env.RESEND_API_KEY,
    fromEmail: env.CONTACT_FROM_EMAIL,
    toEmail: env.CONTACT_TO_EMAIL,
  });

  const result = await submitContactInquiry(input, gateway);
  if (result.status === 'sent') {
    return NextResponse.json(result, { status: 200 });
  }

  const status = result.code === 'VALIDATION_ERROR' ? 400 : 502;
  return NextResponse.json({ code: result.code, fields: result.fields }, { status });
}
```

Create `__tests__/contactRoute.test.ts`:

```ts
import { describe, expect, it, vi } from 'vite-plus/test';

vi.mock('src/config/env', () => ({
  env: {
    RESEND_API_KEY: 're_test_key',
    CONTACT_FROM_EMAIL: 'Atelier <no-reply@victoraunon.com>',
    CONTACT_TO_EMAIL: 'hola@victoraunon.com',
  },
}));

const mockSendContactInquiry = vi.fn();

vi.mock('src/features/contact/infrastructure/resendContactEmailGateway', () => ({
  createResendContactEmailGateway: () => ({
    sendContactInquiry: mockSendContactInquiry,
  }),
}));

import { POST } from 'app/api/contact/route';

describe('POST /api/contact', () => {
  it('returns 200 when inquiry is valid and sent', async () => {
    mockSendContactInquiry.mockResolvedValueOnce(undefined);

    const request = new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.70' },
      body: JSON.stringify({
        name: 'Elena Martín',
        email: 'elena@startup.io',
        topic: 'architecture',
        message: 'Queremos planificar una migración de arquitectura frontend.',
        privacyAccepted: true,
        startedAt: Date.now() - 10_000,
        locale: 'es',
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: 'sent' });
  });

  it('returns 400 with field errors for invalid payloads', async () => {
    const request = new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.71' },
      body: JSON.stringify({
        name: 'A',
        email: 'invalid',
        message: 'hi',
        privacyAccepted: false,
        startedAt: Date.now() - 10_000,
      }),
    });

    const response = await POST(request);
    expect(response.status).toBe(400);
    const json = (await response.json()) as { code: string; fields?: Record<string, string> };
    expect(json.code).toBe('VALIDATION_ERROR');
    expect(json.fields?.email).toBe('INVALID_EMAIL');
  });
});
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vp test __tests__/submitContactInquiry.test.ts __tests__/contactRoute.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/features/contact/application/ src/features/contact/infrastructure/ app/api/contact/route.ts __tests__/submitContactInquiry.test.ts __tests__/contactRoute.test.ts
git commit -m "feat(contact): add Resend email gateway, use case, and POST /api/contact route"
```

---

### Task 8: Expand i18n Dictionaries for Editorial Contact Page

**Files:**
- Modify: `src/i18n/types.ts`
- Modify: `src/i18n/dictionaries/es.ts`
- Modify: `src/i18n/dictionaries/en.ts`

**Interfaces:**
- Consumes: `Dictionary['contactPage']`
- Produces: Complete bilingual `es`/`en` copy for topics, privacy label, SLA notes, direct channel card, validation messages, and rate-limit error (removing `recaptchaRequired`)

- [ ] **Step 1: Update `contactPage` interface in `src/i18n/types.ts`**

Replace `contactPage` in `src/i18n/types.ts` (lines 172–189):

```ts
  readonly contactPage: {
    readonly metaTitle: string;
    readonly metaDescription: string;
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly topicLabel: string;
    readonly topics: {
      readonly architecture: string;
      readonly consulting: string;
      readonly product: string;
      readonly general: string;
    };
    readonly nameLabel: string;
    readonly namePlaceholder: string;
    readonly emailLabel: string;
    readonly emailPlaceholder: string;
    readonly messageLabel: string;
    readonly messagePlaceholder: string;
    readonly privacyPrefix: string;
    readonly privacyLinkLabel: string;
    readonly submit: string;
    readonly sending: string;
    readonly successTitle: string;
    readonly successMessage: string;
    readonly sendAnother: string;
    readonly errorMessage: string;
    readonly rateLimitedMessage: string;
    readonly validationErrors: {
      readonly name: string;
      readonly email: string;
      readonly message: string;
      readonly privacy: string;
    };
    readonly asideEyebrow: string;
    readonly asideTitle: string;
    readonly asideDescription: string;
    readonly responseSla: string;
    readonly locationLabel: string;
    readonly directEmailLabel: string;
    readonly bookingCtaLabel: string;
    readonly errorTitle: string;
    readonly errorDescription: string;
    readonly errorRetry: string;
  };
```

- [ ] **Step 2: Update `contactPage` in `src/i18n/dictionaries/es.ts` and `src/i18n/dictionaries/en.ts`**

In `src/i18n/dictionaries/es.ts`:

```ts
  contactPage: {
    metaTitle: 'Víctor Auñón — Contacto',
    metaDescription:
      'Contacta con Víctor Auñón para consultoría de arquitectura frontend, proyectos web o colaboraciones técnicas.',
    eyebrow: 'Contacto directo',
    title: 'Hablemos de tu proyecto',
    subtitle:
      'Cuéntame qué estás construyendo, qué reto técnico tienes delante o cómo puedo ayudar a tu equipo. Respondo personalmente en menos de 24 horas laborables.',
    topicLabel: 'Motivo de la consulta',
    topics: {
      architecture: 'Arquitectura',
      consulting: 'Consultoría / Auditoría',
      product: 'Desarrollo de producto',
      general: 'Consulta general',
    },
    nameLabel: 'Nombre',
    namePlaceholder: 'Tu nombre completo',
    emailLabel: 'Correo electrónico',
    emailPlaceholder: 'tu@correo.com',
    messageLabel: 'Mensaje',
    messagePlaceholder: 'Contexto del proyecto, plazos aproximados y objetivos…',
    privacyPrefix: 'He leído y acepto la ',
    privacyLinkLabel: 'Política de privacidad',
    submit: 'Enviar mensaje',
    sending: 'Enviando…',
    successTitle: 'Mensaje recibido en el taller',
    successMessage:
      'Gracias por escribir. Revisaré tu mensaje y te responderé personalmente en menos de 24 horas laborables.',
    sendAnother: 'Enviar otra consulta',
    errorMessage:
      'No se pudo enviar el mensaje en este momento. Inténtalo de nuevo o escríbeme directamente a hola@victoraunon.com.',
    rateLimitedMessage: 'Has enviado varias consultas seguidas. Inténtalo de nuevo en unos minutos.',
    validationErrors: {
      name: 'Introduce tu nombre (mínimo 2 caracteres).',
      email: 'Introduce un correo electrónico válido.',
      message: 'Cuéntame un poco más (mínimo 10 caracteres).',
      privacy: 'Debes aceptar la política de privacidad antes de enviar.',
    },
    asideEyebrow: 'Atelier directo',
    asideTitle: 'Comunicación sin intermediarios',
    asideDescription:
      'Sin comerciales ni cadenas de reenvío: cada consulta llega directamente a mi bandeja y recibe una valoración técnica honesta.',
    responseSla: 'Respuesta habitual en < 24h laborables',
    locationLabel: 'Valencia, España · Remoto EU/Global',
    directEmailLabel: 'Correo directo',
    bookingCtaLabel: 'Reservar llamada de 20 min',
    errorTitle: 'No se pudo cargar la página de contacto',
    errorDescription: 'Ha ocurrido un error inesperado. Puedes reintentar o escribir a hola@victoraunon.com.',
    errorRetry: 'Reintentar',
  },
```

In `src/i18n/dictionaries/en.ts`:

```ts
  contactPage: {
    metaTitle: 'Víctor Auñón — Contact',
    metaDescription:
      'Get in touch with Víctor Auñón for frontend architecture consulting, web projects, or technical collaborations.',
    eyebrow: 'Direct contact',
    title: "Let's talk about your project",
    subtitle:
      'Tell me what you are building, the technical challenge ahead, or how I can help your team. I reply personally within 24 business hours.',
    topicLabel: 'Inquiry topic',
    topics: {
      architecture: 'Architecture',
      consulting: 'Consulting / Audit',
      product: 'Product engineering',
      general: 'General inquiry',
    },
    nameLabel: 'Name',
    namePlaceholder: 'Your full name',
    emailLabel: 'Email address',
    emailPlaceholder: 'you@email.com',
    messageLabel: 'Message',
    messagePlaceholder: 'Project context, rough timeline, and goals…',
    privacyPrefix: 'I have read and accept the ',
    privacyLinkLabel: 'Privacy Policy',
    submit: 'Send message',
    sending: 'Sending…',
    successTitle: 'Message received in the workshop',
    successMessage:
      'Thanks for reaching out. I will review your message and reply personally within 24 business hours.',
    sendAnother: 'Send another inquiry',
    errorMessage:
      'Could not send your message right now. Please try again or email hola@victoraunon.com directly.',
    rateLimitedMessage: 'Too many requests in a short period. Please try again in a few minutes.',
    validationErrors: {
      name: 'Please enter your name (at least 2 characters).',
      email: 'Please enter a valid email address.',
      message: 'Please share a bit more detail (at least 10 characters).',
      privacy: 'Please accept the privacy policy before sending.',
    },
    asideEyebrow: 'Direct atelier',
    asideTitle: 'Direct engineer-to-engineer reply',
    asideDescription:
      'No account managers or handoffs: every inquiry lands directly in my inbox and gets an honest technical assessment.',
    responseSla: 'Typical reply in < 24 business hours',
    locationLabel: 'Valencia, Spain · Remote EU/Global',
    directEmailLabel: 'Direct email',
    bookingCtaLabel: 'Book a 20-min intro call',
    errorTitle: 'Could not load the contact page',
    errorDescription: 'An unexpected error occurred. You can retry or email hola@victoraunon.com.',
    errorRetry: 'Retry',
  },
```

- [ ] **Step 3: Run existing i18n tests to verify dictionary parity**

Run: `npx vp test __tests__/i18n/`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/i18n/types.ts src/i18n/dictionaries/es.ts src/i18n/dictionaries/en.ts
git commit -m "feat(i18n): expand contactPage dictionary for editorial contact view"
```

---

### Task 9: Editorial Contact UI Components (Atelier Digital Atomic Design)

**Files:**
- Create: `src/features/contact/ui/ContactHeroHeader.tsx`
- Create: `src/features/contact/ui/ContactChannelAside.tsx`
- Create: `src/features/contact/ui/ContactInquiryForm.tsx`
- Create: `src/features/contact/ui/EditorialContactView.tsx`
- Create: `src/features/contact/ui/ContactLoadingSkeleton.tsx`
- Create: `src/features/contact/ui/ContactErrorState.tsx`
- Test: `__tests__/EditorialContactView.test.tsx`

**Interfaces:**
- Consumes: `Dictionary['contactPage']`, `POST /api/contact`, `useI18n`, `BorderGlowWrapper`, `AuthorPortrait`
- Produces: Complete Atelier Digital contact page components (strictly 1 component per file, semantic tokens only)

- [ ] **Step 1: Write the failing UI test in `__tests__/EditorialContactView.test.tsx`**

```tsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vite-plus/test';
import { esDictionary } from 'src/i18n/dictionaries/es';
import EditorialContactView from 'src/features/contact/ui/EditorialContactView';

vi.mock('next/link', () => ({
  __esModule: true,
  default: ({
    href,
    children,
    className,
    target,
  }: {
    href: string;
    children: React.ReactNode;
    className?: string;
    target?: string;
  }) => (
    <a href={href} className={className} target={target}>
      {children}
    </a>
  ),
}));

describe('EditorialContactView', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders hero, topic pills, direct channel aside, and validates required fields', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const user = userEvent.setup();

    render(<EditorialContactView copy={esDictionary.contactPage} bookingUrl="" />);

    expect(screen.getByRole('heading', { level: 1, name: /Hablemos de tu proyecto/i })).toBeInTheDocument();
    expect(screen.getByText('hola@victoraunon.com')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }));

    expect(screen.getByText(/Introduce tu nombre/i)).toBeInTheDocument();
    expect(screen.getByText(/Introduce un correo electrónico válido/i)).toBeInTheDocument();
    expect(screen.getByText(/mínimo 10 caracteres/i)).toBeInTheDocument();
    expect(screen.getByText(/aceptar la política de privacidad/i)).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('submits valid inquiry to /api/contact and shows confirmation state', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({ status: 'sent' }),
    } as Response);
    const user = userEvent.setup();

    render(
      <EditorialContactView
        copy={esDictionary.contactPage}
        bookingUrl="https://cal.com/victoraunon/20min"
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Consultoría / Auditoría' }));
    await user.type(screen.getByLabelText('Nombre'), 'Elena Martín');
    await user.type(screen.getByLabelText('Correo electrónico'), 'elena@startup.io');
    await user.type(
      screen.getByLabelText('Mensaje'),
      'Necesitamos una auditoría de arquitectura frontend para el próximo trimestre.',
    );
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/Mensaje recibido en el taller/i);
    });

    expect(fetchSpy).toHaveBeenCalledWith(
      '/api/contact',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      }),
    );
  });

  it('shows controlled error alert when /api/contact returns server error', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 502,
      json: async () => ({ code: 'PROVIDER_ERROR' }),
    } as Response);
    const user = userEvent.setup();

    render(<EditorialContactView copy={esDictionary.contactPage} bookingUrl="" />);

    await user.type(screen.getByLabelText('Nombre'), 'Elena Martín');
    await user.type(screen.getByLabelText('Correo electrónico'), 'elena@startup.io');
    await user.type(
      screen.getByLabelText('Mensaje'),
      'Queremos conversar sobre una posible colaboración técnica.',
    );
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'Enviar mensaje' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/No se pudo enviar el mensaje/i);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vp test __tests__/EditorialContactView.test.tsx`
Expected: FAIL — module not found.

- [ ] **Step 3: Create the 6 Atomic UI components**

Create `src/features/contact/ui/ContactHeroHeader.tsx`:

```tsx
import type { JSX } from 'react';

interface ContactHeroHeaderProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
}

export default function ContactHeroHeader({
  eyebrow,
  title,
  subtitle,
}: ContactHeroHeaderProps): JSX.Element {
  return (
    <header className="flex flex-col gap-5 max-w-3xl pb-10 border-b border-outline-variant/25">
      <p className="font-mono text-xs uppercase tracking-widest text-primary">{eyebrow}</p>
      <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-on-surface leading-tight tracking-tight">
        {title}
      </h1>
      <p className="font-sans text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-2xl">
        {subtitle}
      </p>
    </header>
  );
}
```

Create `src/features/contact/ui/ContactChannelAside.tsx`:

```tsx
import { Calendar, Clock, Mail, MapPin } from 'lucide-react';
import BorderGlowWrapper from 'components/ui/BorderGlow';
import AuthorPortrait from 'src/features/services/ui/AuthorPortrait';
import type { Dictionary } from 'src/i18n/types';
import type { JSX } from 'react';

interface ContactChannelAsideProps {
  readonly copy: Dictionary['contactPage'];
  readonly bookingUrl: string;
}

export default function ContactChannelAside({
  copy,
  bookingUrl,
}: ContactChannelAsideProps): JSX.Element {
  return (
    <div className="lg:col-span-5 flex flex-col gap-6">
      <BorderGlowWrapper>
        <aside
          aria-label={copy.asideEyebrow}
          className="rounded-2xl bg-surface-container-low border border-outline-variant/40 p-6 sm:p-8 flex flex-col gap-6 w-full"
        >
          <div className="flex items-center gap-4">
            <AuthorPortrait
              src="/images/avatar.jpg"
              name="Víctor Auñón"
              initials="VA"
            />
            <div className="flex flex-col gap-0.5">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                {copy.asideEyebrow}
              </p>
              <p className="font-serif text-xl text-on-surface">Víctor Auñón</p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="font-serif text-2xl font-normal text-on-surface leading-snug">
              {copy.asideTitle}
            </h2>
            <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
              {copy.asideDescription}
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-4 border-t border-outline-variant/25">
            <a
              href="mailto:hola@victoraunon.com"
              className="atelier-pressable inline-flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-surface-container border border-outline-variant/40 hover:border-primary/50 text-on-surface hover:text-primary transition-colors"
            >
              <span className="inline-flex items-center gap-2.5 font-mono text-xs">
                <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>hola@victoraunon.com</span>
              </span>
              <span className="font-mono text-xs text-outline">{copy.directEmailLabel}</span>
            </a>

            {bookingUrl.length > 0 && (
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="atelier-pressable inline-flex items-center gap-2.5 px-4 py-3 rounded-lg bg-surface-container-high border border-outline-variant/50 text-on-surface hover:border-primary/50 hover:text-primary font-mono text-xs"
              >
                <Calendar className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>{copy.bookingCtaLabel}</span>
              </a>
            )}
          </div>

          <ul className="flex flex-col gap-2.5 pt-4 border-t border-outline-variant/25 font-mono text-xs text-outline">
            <li className="inline-flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
              <span>{copy.responseSla}</span>
            </li>
            <li className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              <span>{copy.locationLabel}</span>
            </li>
          </ul>
        </aside>
      </BorderGlowWrapper>
    </div>
  );
}
```

Create `src/features/contact/ui/ContactInquiryForm.tsx`:

```tsx
'use client';

import Link from 'next/link';
import { CheckCircle2, Send } from 'lucide-react';
import { useState, type FormEvent, type JSX } from 'react';
import { useI18n } from 'src/i18n/I18nProvider';
import type { Dictionary } from 'src/i18n/types';
import {
  CONTACT_TOPICS,
  type ContactFieldErrors,
  type ContactTopic,
} from '../domain/contactTypes';
import { validateContactInput } from '../domain/contactValidation';

interface ContactInquiryFormProps {
  readonly copy: Dictionary['contactPage'];
}

const INPUT_CLASS =
  'w-full px-4 py-3 rounded-lg bg-surface-container text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:border-primary/70 font-sans text-sm transition-colors disabled:opacity-60';

export default function ContactInquiryForm({ copy }: ContactInquiryFormProps): JSX.Element {
  const { locale, pathFor } = useI18n();
  const [startedAt] = useState<number>(() => Date.now());
  const [topic, setTopic] = useState<ContactTopic>('architecture');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [website, setWebsite] = useState('');
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  function resetForm(): void {
    setName('');
    setEmail('');
    setMessage('');
    setPrivacyAccepted(false);
    setFieldErrors({});
    setServerError('');
    setSent(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setServerError('');

    const validation = validateContactInput(
      { name, email, topic, message, privacyAccepted, locale },
      startedAt + 5_000,
    );

    if (!validation.ok) {
      setFieldErrors(validation.fields);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: validation.value.name,
          email: validation.value.email,
          topic,
          message: validation.value.message,
          privacyAccepted,
          website,
          startedAt,
          locale,
        }),
      });

      if (!response.ok) {
        setServerError(response.status === 429 ? copy.rateLimitedMessage : copy.errorMessage);
        return;
      }

      setSent(true);
    } catch {
      setServerError(copy.errorMessage);
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <div
        role="status"
        className="rounded-2xl bg-surface-container-low border border-outline-variant/40 p-8 sm:p-10 flex flex-col items-start gap-5"
      >
        <CheckCircle2 className="w-8 h-8 text-secondary" aria-hidden="true" />
        <h2 className="font-serif text-2xl sm:text-3xl font-normal text-on-surface">
          {copy.successTitle}
        </h2>
        <p className="font-sans text-base text-on-surface-variant leading-relaxed max-w-lg">
          {copy.successMessage}
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="atelier-pressable px-4 py-2.5 rounded-lg bg-surface-container-high border border-outline-variant/50 text-primary hover:border-primary/50 font-mono text-xs cursor-pointer"
        >
          {copy.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl bg-surface-container-low border border-outline-variant/40 p-6 sm:p-8 lg:p-10 flex flex-col gap-6"
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="font-mono text-xs uppercase tracking-wider text-outline">
          {copy.topicLabel}
        </legend>
        <div className="flex flex-wrap gap-2">
          {CONTACT_TOPICS.map((item) => {
            const active = topic === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setTopic(item)}
                className={
                  active
                    ? 'atelier-pressable px-3.5 py-2 rounded-lg bg-primary-container text-on-primary-container font-mono text-xs font-medium cursor-pointer'
                    : 'atelier-pressable px-3.5 py-2 rounded-lg bg-surface-container border border-outline-variant/40 text-on-surface-variant hover:border-primary/50 hover:text-on-surface font-mono text-xs cursor-pointer'
                }
              >
                {copy.topics[item]}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-name" className="font-mono text-xs uppercase tracking-wider text-outline">
            {copy.nameLabel}
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            required
            disabled={submitting}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={copy.namePlaceholder}
            aria-invalid={Boolean(fieldErrors.name)}
            className={INPUT_CLASS}
          />
          {fieldErrors.name && (
            <p className="font-mono text-xs text-primary">{copy.validationErrors.name}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="contact-email" className="font-mono text-xs uppercase tracking-wider text-outline">
            {copy.emailLabel}
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            required
            disabled={submitting}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={copy.emailPlaceholder}
            aria-invalid={Boolean(fieldErrors.email)}
            className={INPUT_CLASS}
          />
          {fieldErrors.email && (
            <p className="font-mono text-xs text-primary">{copy.validationErrors.email}</p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className="font-mono text-xs uppercase tracking-wider text-outline">
          {copy.messageLabel}
        </label>
        <textarea
          id="contact-message"
          rows={6}
          required
          disabled={submitting}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={copy.messagePlaceholder}
          aria-invalid={Boolean(fieldErrors.message)}
          className={`${INPUT_CLASS} resize-y`}
        />
        {fieldErrors.message && (
          <p className="font-mono text-xs text-primary">{copy.validationErrors.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label className="inline-flex items-start gap-3 cursor-pointer font-sans text-sm text-on-surface-variant">
          <input
            type="checkbox"
            checked={privacyAccepted}
            disabled={submitting}
            onChange={(event) => setPrivacyAccepted(event.target.checked)}
            aria-invalid={Boolean(fieldErrors.privacyAccepted)}
            className="mt-1 h-4 w-4 rounded border-outline-variant bg-surface-container accent-primary cursor-pointer"
          />
          <span>
            {copy.privacyPrefix}
            <Link
              href={pathFor('privacy')}
              target="_blank"
              className="text-primary underline underline-offset-4 hover:text-primary-fixed"
            >
              {copy.privacyLinkLabel}
            </Link>
          </span>
        </label>
        {fieldErrors.privacyAccepted && (
          <p className="font-mono text-xs text-primary">{copy.validationErrors.privacy}</p>
        )}
      </div>

      {serverError !== '' && (
        <p role="alert" className="rounded-lg bg-surface-container border border-primary/40 px-4 py-3 font-mono text-xs text-primary">
          {serverError}
        </p>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="atelier-pressable inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary font-mono text-xs font-medium tracking-wide cursor-pointer disabled:opacity-60"
        >
          <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{submitting ? copy.sending : copy.submit}</span>
        </button>
      </div>
    </form>
  );
}
```

Create `src/features/contact/ui/EditorialContactView.tsx`:

```tsx
import type { Dictionary } from 'src/i18n/types';
import type { JSX } from 'react';
import ContactChannelAside from './ContactChannelAside';
import ContactHeroHeader from './ContactHeroHeader';
import ContactInquiryForm from './ContactInquiryForm';

interface EditorialContactViewProps {
  readonly copy: Dictionary['contactPage'];
  readonly bookingUrl: string;
}

export default function EditorialContactView({
  copy,
  bookingUrl,
}: EditorialContactViewProps): JSX.Element {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12 sm:py-16 flex flex-col gap-12">
      <ContactHeroHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
      />

      <section
        aria-label={copy.eyebrow}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
      >
        <div className="lg:col-span-7">
          <ContactInquiryForm copy={copy} />
        </div>
        <ContactChannelAside copy={copy} bookingUrl={bookingUrl} />
      </section>
    </div>
  );
}
```

Create `src/features/contact/ui/ContactLoadingSkeleton.tsx`:

```tsx
import type { JSX } from 'react';

export default function ContactLoadingSkeleton(): JSX.Element {
  return (
    <div
      aria-busy="true"
      className="max-w-7xl mx-auto px-6 sm:px-8 py-12 sm:py-16 flex flex-col gap-12 animate-pulse"
    >
      <div className="flex flex-col gap-4 max-w-2xl pb-10 border-b border-outline-variant/25">
        <div className="h-3 w-32 rounded bg-surface-container-high" />
        <div className="h-12 w-3/4 rounded bg-surface-container-high" />
        <div className="h-5 w-full rounded bg-surface-container" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 h-96 rounded-2xl bg-surface-container-low border border-outline-variant/30" />
        <div className="lg:col-span-5 h-80 rounded-2xl bg-surface-container-low border border-outline-variant/30" />
      </div>
    </div>
  );
}
```

Create `src/features/contact/ui/ContactErrorState.tsx`:

```tsx
'use client';

import type { JSX } from 'react';
import { useI18n } from 'src/i18n/I18nProvider';

interface ContactErrorStateProps {
  readonly onRetry?: () => void;
}

export default function ContactErrorState({ onRetry }: ContactErrorStateProps): JSX.Element {
  const { dictionary } = useI18n();
  const { contactPage } = dictionary;

  return (
    <div className="max-w-3xl mx-auto px-6 py-20 text-center flex flex-col items-center gap-5">
      <h1 className="font-serif text-3xl text-on-surface">{contactPage.errorTitle}</h1>
      <p className="font-sans text-base text-on-surface-variant">{contactPage.errorDescription}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="atelier-pressable px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container font-mono text-xs font-medium cursor-pointer"
        >
          {contactPage.errorRetry}
        </button>
      )}
    </div>
  );
}
```

- [ ] **Step 4: Run UI test to verify it passes**

Run: `npx vp test __tests__/EditorialContactView.test.tsx`
Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add src/features/contact/ui/ __tests__/EditorialContactView.test.tsx
git commit -m "feat(contact): add Atelier Digital editorial contact UI components"
```

---

### Task 10: Wire Contact Route & Remove Legacy `submit-form` + `reCAPTCHA`

**Files:**
- Modify: `app/[locale]/contact/page.tsx`
- Create: `app/[locale]/contact/loading.tsx`
- Create: `app/[locale]/contact/error.tsx`
- Modify: `app/[locale]/cookies/cookies.ts` (remove `_GRECAPTCHA` entries in both `es` and `en`)
- Delete: `components/ContactForm/ContactForm.tsx`
- Delete: `components/ContactForm/index.ts`
- Delete: `hooks/useFormValidation.tsx`
- Delete: `__tests__/ContactForm.test.tsx`

**Interfaces:**
- Consumes: `EditorialContactView`, `ContactLoadingSkeleton`, `ContactErrorState`, `env.SERVICES_BOOKING_URL`
- Produces: Complete `/[locale]/contact` route with zero `submit-form.com` or Google reCAPTCHA dependencies

- [ ] **Step 1: Update `app/[locale]/contact/page.tsx` and add `loading.tsx` / `error.tsx`**

Update `app/[locale]/contact/page.tsx`:

```tsx
import { env } from 'src/config/env';
import { commonMetadata, commonMetaOpenGraph } from 'app/commonMetadata';
import EditorialContactView from 'src/features/contact/ui/EditorialContactView';
import { getDictionary } from 'src/i18n/getDictionary';
import { buildLocalizedAlternates, getOpenGraphLocale } from 'src/i18n/metadata';
import { isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';
import type { Metadata } from 'next';
import type { JSX } from 'react';

interface ContactPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export async function generateMetadata({ params }: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const { contactPage } = getDictionary(resolvedLocale);
  const alternates = buildLocalizedAlternates('contact', resolvedLocale);

  return {
    ...commonMetadata,
    title: contactPage.metaTitle,
    description: contactPage.metaDescription,
    alternates,
    openGraph: {
      ...commonMetaOpenGraph,
      url: String(alternates.canonical ?? ''),
      title: contactPage.metaTitle,
      description: contactPage.metaDescription,
      locale: getOpenGraphLocale(resolvedLocale),
    },
  };
}

export default async function Contact({ params }: ContactPageProps): Promise<JSX.Element> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const { contactPage } = getDictionary(resolvedLocale);

  return <EditorialContactView copy={contactPage} bookingUrl={env.SERVICES_BOOKING_URL} />;
}
```

Create `app/[locale]/contact/loading.tsx`:

```tsx
import type { JSX } from 'react';
import ContactLoadingSkeleton from 'src/features/contact/ui/ContactLoadingSkeleton';

export default function ContactLoading(): JSX.Element {
  return <ContactLoadingSkeleton />;
}
```

Create `app/[locale]/contact/error.tsx`:

```tsx
'use client';

import type { JSX } from 'react';
import ContactErrorState from 'src/features/contact/ui/ContactErrorState';

interface ContactErrorProps {
  readonly reset: () => void;
}

export default function ContactError({ reset }: ContactErrorProps): JSX.Element {
  return <ContactErrorState onRetry={reset} />;
}
```

- [ ] **Step 2: Remove legacy files and uninstall `react-google-recaptcha`**

```bash
rm -rf components/ContactForm hooks/useFormValidation.tsx __tests__/ContactForm.test.tsx
npm uninstall react-google-recaptcha
```

- [ ] **Step 3: Remove `_GRECAPTCHA` entries from `app/[locale]/cookies/cookies.ts`**

Edit `app/[locale]/cookies/cookies.ts` to remove the `_GRECAPTCHA` cookie objects from both the Spanish and English cookie lists (since Google reCAPTCHA is no longer loaded anywhere in the site).

- [ ] **Step 4: Run full test suite and quality checks**

Run:
```bash
npx vp test
npx vp check
```
Expected: All tests PASS and `vp check` (Oxfmt + Oxlint + TypeScript type-check + Clean Architecture boundary rules) exits 0 with zero warnings or errors.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat(contact): replace legacy submit-form contact page with editorial contact flow"
```

---

### Task 11: Read-Only Email Health Check (`/api/health/email`) & Daily GitHub Action

**Files:**
- Create: `src/features/newsletter/application/checkEmailHealth.ts`
- Create: `src/features/newsletter/infrastructure/resendHealthProbe.ts`
- Create: `app/api/health/email/route.ts`
- Create: `.github/workflows/email-health.yaml`
- Test: `__tests__/emailHealthRoute.test.ts`

**Interfaces:**
- Consumes: `env.RESEND_API_KEY`, `env.RESEND_AUDIENCE_ID`, `env.CONTACT_FROM_EMAIL`, `env.CONTACT_TO_EMAIL`, `env.NEWSLETTER_FROM_EMAIL`, `env.HEALTH_CHECK_TOKEN`
- Produces: `GET /api/health/email` (requires `Authorization: Bearer <HEALTH_CHECK_TOKEN>`) verifying in read-only mode that Resend API key is valid, sending domain is `verified`, and the configured Audience exists; daily GitHub Action at `08:00 UTC` + manual `workflow_dispatch`.

- [ ] **Step 1: Write the failing test in `__tests__/emailHealthRoute.test.ts`**

```ts
import { describe, expect, it, vi } from 'vite-plus/test';

vi.mock('src/config/env', () => ({
  env: {
    RESEND_API_KEY: 're_test_key',
    RESEND_AUDIENCE_ID: 'aud_123',
    CONTACT_FROM_EMAIL: 'Atelier <no-reply@victoraunon.com>',
    CONTACT_TO_EMAIL: 'hola@victoraunon.com',
    NEWSLETTER_FROM_EMAIL: 'Víctor <despacho@victoraunon.com>',
    HEALTH_CHECK_TOKEN: 'secret-token-123',
  },
}));

const mockProbe = vi.fn();

vi.mock('src/features/newsletter/infrastructure/resendHealthProbe', () => ({
  createResendHealthProbe: () => ({
    probe: mockProbe,
  }),
}));

import { GET } from 'app/api/health/email/route';

describe('GET /api/health/email', () => {
  it('returns 401 when bearer token is missing or invalid', async () => {
    const request = new Request('http://localhost/api/health/email', {
      headers: { Authorization: 'Bearer wrong-token' },
    });

    const response = await GET(request);
    expect(response.status).toBe(401);
  });

  it('returns 200 when domain is verified and audience exists', async () => {
    mockProbe.mockResolvedValueOnce({
      domainVerified: true,
      audienceFound: true,
    });

    const request = new Request('http://localhost/api/health/email', {
      headers: { Authorization: 'Bearer secret-token-123' },
    });

    const response = await GET(request);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      status: 'ok',
      checks: {
        envConfigured: true,
        domainVerified: true,
        audienceFound: true,
      },
    });
  });

  it('returns 503 when domain is not verified or audience is missing', async () => {
    mockProbe.mockResolvedValueOnce({
      domainVerified: false,
      audienceFound: true,
    });

    const request = new Request('http://localhost/api/health/email', {
      headers: { Authorization: 'Bearer secret-token-123' },
    });

    const response = await GET(request);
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
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vp test __tests__/emailHealthRoute.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement health-check use case, Resend read-only probe, Route Handler, and daily GitHub Action**

Create `src/features/newsletter/application/checkEmailHealth.ts`:

```ts
export interface EmailHealthProbeResult {
  readonly domainVerified: boolean;
  readonly audienceFound: boolean;
}

export interface EmailHealthProbe {
  probe(): Promise<EmailHealthProbeResult>;
}

export interface EmailHealthReport {
  readonly status: 'ok' | 'degraded';
  readonly checks: {
    readonly envConfigured: boolean;
    readonly domainVerified: boolean;
    readonly audienceFound: boolean;
  };
}

export async function checkEmailHealth(
  envConfigured: boolean,
  probe: EmailHealthProbe,
): Promise<EmailHealthReport> {
  if (!envConfigured) {
    return {
      status: 'degraded',
      checks: { envConfigured: false, domainVerified: false, audienceFound: false },
    };
  }

  try {
    const result = await probe.probe();
    const healthy = result.domainVerified && result.audienceFound;
    return {
      status: healthy ? 'ok' : 'degraded',
      checks: {
        envConfigured: true,
        domainVerified: result.domainVerified,
        audienceFound: result.audienceFound,
      },
    };
  } catch {
    return {
      status: 'degraded',
      checks: { envConfigured: true, domainVerified: false, audienceFound: false },
    };
  }
}
```

Create `src/features/newsletter/infrastructure/resendHealthProbe.ts`:

```ts
import { Resend } from 'resend';
import type {
  EmailHealthProbe,
  EmailHealthProbeResult,
} from '../application/checkEmailHealth';

export interface ResendHealthProbeConfig {
  readonly apiKey: string;
  readonly audienceId: string;
  readonly expectedDomain: string;
}

export function extractDomainFromAddress(fromEmail: string): string {
  const match = fromEmail.match(/@([^\s>]+)/);
  return match?.[1]?.toLowerCase() ?? '';
}

export function createResendHealthProbe(config: ResendHealthProbeConfig): EmailHealthProbe {
  const client = new Resend(config.apiKey);

  return {
    async probe(): Promise<EmailHealthProbeResult> {
      const [domainsResponse, audienceResponse] = await Promise.all([
        client.domains.list(),
        client.audiences.get(config.audienceId),
      ]);

      const domainList = domainsResponse.data?.data ?? [];
      const domainVerified = domainList.some(
        (item) =>
          item.name.toLowerCase() === config.expectedDomain.toLowerCase() &&
          item.status === 'verified',
      );
      const audienceFound = Boolean(audienceResponse.data?.id) && !audienceResponse.error;

      return { domainVerified, audienceFound };
    },
  };
}
```

Create `app/api/health/email/route.ts`:

```ts
import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { env } from 'src/config/env';
import { checkEmailHealth } from 'src/features/newsletter/application/checkEmailHealth';
import {
  createResendHealthProbe,
  extractDomainFromAddress,
} from 'src/features/newsletter/infrastructure/resendHealthProbe';

function isAuthorized(request: Request, expectedToken: string): boolean {
  if (expectedToken.length === 0) {
    return false;
  }
  const header = request.headers.get('authorization') ?? '';
  const prefix = 'Bearer ';
  if (!header.startsWith(prefix)) {
    return false;
  }
  const provided = Buffer.from(header.slice(prefix.length));
  const expected = Buffer.from(expectedToken);
  if (provided.length !== expected.length) {
    return false;
  }
  return timingSafeEqual(provided, expected);
}

function isEmailEnvConfigured(): boolean {
  return (
    env.RESEND_API_KEY.length > 0 &&
    env.RESEND_AUDIENCE_ID.length > 0 &&
    env.CONTACT_FROM_EMAIL.length > 0 &&
    env.CONTACT_TO_EMAIL.length > 0 &&
    env.NEWSLETTER_FROM_EMAIL.length > 0
  );
}

export async function GET(request: Request): Promise<NextResponse> {
  if (!isAuthorized(request, env.HEALTH_CHECK_TOKEN)) {
    return NextResponse.json({ code: 'UNAUTHORIZED' }, { status: 401 });
  }

  const probe = createResendHealthProbe({
    apiKey: env.RESEND_API_KEY,
    audienceId: env.RESEND_AUDIENCE_ID,
    expectedDomain: extractDomainFromAddress(env.CONTACT_FROM_EMAIL),
  });

  const report = await checkEmailHealth(isEmailEnvConfigured(), probe);
  return NextResponse.json(report, { status: report.status === 'ok' ? 200 : 503 });
}
```

Create `.github/workflows/email-health.yaml`:

```yaml
name: Daily Email & Newsletter Health Check

on:
  schedule:
    - cron: '0 8 * * *'
  workflow_dispatch:

jobs:
  check-email-health:
    runs-on: ubuntu-latest
    steps:
      - name: Verify /api/health/email in production
        env:
          SITE_URL: ${{ vars.SITE_URL || 'https://victoraunon.com' }}
          HEALTH_CHECK_TOKEN: ${{ secrets.HEALTH_CHECK_TOKEN }}
        run: |
          if [ -z "$HEALTH_CHECK_TOKEN" ]; then
            echo "Missing HEALTH_CHECK_TOKEN repository secret"
            exit 1
          fi
          curl --fail --silent --show-error \
            -H "Authorization: Bearer ${HEALTH_CHECK_TOKEN}" \
            "${SITE_URL}/api/health/email"
```

- [ ] **Step 4: Run tests and quality gate**

Run:
```bash
npx vp test __tests__/emailHealthRoute.test.ts
npx vp test
npx vp check
```
Expected: All tests PASS and `vp check` exits 0.

- [ ] **Step 5: Commit**

```bash
git add src/features/newsletter/application/checkEmailHealth.ts src/features/newsletter/infrastructure/resendHealthProbe.ts app/api/health/email/route.ts .github/workflows/email-health.yaml __tests__/emailHealthRoute.test.ts
git commit -m "feat(health): add read-only Resend health endpoint and daily GitHub Action"
```

---

## Operational Setup Checklist (Post-Implementation, Manual in Resend)

> [!IMPORTANT]
> Before testing in production, configure these items in the Resend dashboard and Vercel environment variables:
> 1. Verify your domain `victoraunon.com` in Resend (add SPF + DKIM DNS records).
> 2. Create an Audience in Resend (e.g., "Despacho Periódico") and copy its `RESEND_AUDIENCE_ID`.
> 3. Generate an API key (`RESEND_API_KEY`) with permission to send emails and manage contacts.
> 4. Set `RESEND_API_KEY`, `RESEND_AUDIENCE_ID`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, and `NEWSLETTER_FROM_EMAIL` in `.env.local` (dev) and Vercel Project Settings (production).
> 5. To send a newsletter issue, open **Broadcasts** in Resend, pick your Audience, write your note, and send (Resend injects the unsubscribe link automatically).
