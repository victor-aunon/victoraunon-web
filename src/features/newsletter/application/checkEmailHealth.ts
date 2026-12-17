export interface EmailHealthProbeResult {
  readonly domainVerified: boolean;
  readonly audienceFound: boolean;
}

export interface EmailHealthProbe {
  check(): Promise<EmailHealthProbeResult>;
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
      checks: {
        envConfigured: false,
        domainVerified: false,
        audienceFound: false,
      },
    };
  }

  try {
    const { domainVerified, audienceFound } = await probe.check();
    const isHealthy = domainVerified && audienceFound;
    return {
      status: isHealthy ? 'ok' : 'degraded',
      checks: {
        envConfigured: true,
        domainVerified,
        audienceFound,
      },
    };
  } catch {
    return {
      status: 'degraded',
      checks: {
        envConfigured: true,
        domainVerified: false,
        audienceFound: false,
      },
    };
  }
}
