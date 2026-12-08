'use client';

import { useEffect, useState } from 'react';
import { getCookie, hasCookie, setCookie } from 'cookies-next';

interface UseCookieConsent {
  acceptConsent: (onlyRequired?: boolean) => void;
  acceptConsentAll: () => void;
  denyConsent: () => void;
  isPreferencesVisible: boolean;
  setIsPreferencesVisible: React.Dispatch<React.SetStateAction<boolean>>;
  handleAnalyticsChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  allowAnalytics: boolean;
  shouldShowBanner: boolean;
}

interface CookieConsent {
  accepted: boolean;
  categories: string[];
}

type ConsentState = 'granted' | 'denied';

interface ConsentParams {
  ad_storage: ConsentState;
  analytics_storage: ConsentState;
}

type Gtag = (command: 'consent', action: 'update', params: ConsentParams) => void;

interface GtagEntry {
  gtagfun: Gtag;
}

const THREE_MONTHS_SECONDS = 60 * 60 * 24 * 30 * 3;

function isGtagEntry(entry: unknown): entry is GtagEntry {
  return (
    typeof entry === 'object' &&
    entry !== null &&
    'gtagfun' in entry &&
    typeof entry.gtagfun === 'function'
  );
}

function getGtag(): Gtag | undefined {
  const entries = window.dataLayer ?? [];
  const match = entries.find(isGtagEntry);
  return match?.gtagfun;
}

function updateAnalyticsConsent(analyticsStorage: ConsentState): void {
  const gtag = getGtag();
  gtag?.('consent', 'update', {
    ad_storage: 'denied',
    analytics_storage: analyticsStorage,
  });
}

function readStoredConsent(): CookieConsent | undefined {
  if (!hasCookie('cookieConsent')) return undefined;
  const raw = getCookie('cookieConsent')?.valueOf();
  if (typeof raw !== 'string') return undefined;
  return JSON.parse(raw) as CookieConsent;
}

function writeStoredConsent(consent: CookieConsent): void {
  setCookie('cookieConsent', consent, { maxAge: THREE_MONTHS_SECONDS });
}

function resolveCategories(includeAnalytics: boolean): string[] {
  return includeAnalytics ? ['required', 'analytics'] : ['required'];
}

export default function useCookieConsent(): UseCookieConsent {
  const [shouldShowBanner, setShouldShowBanner] = useState(true);
  const [isPreferencesVisible, setIsPreferencesVisible] = useState(false);
  const [allowAnalytics, setAllowAnalytics] = useState(false);

  useEffect(() => {
    const stored = readStoredConsent();
    if (!stored) return;
    if (stored.accepted) setShouldShowBanner(false);
    if (!stored.categories.includes('analytics')) return;
    setAllowAnalytics(true);
    updateAnalyticsConsent('granted');
  }, [shouldShowBanner]);

  const accept = (grantAnalytics: boolean): void => {
    setAllowAnalytics(grantAnalytics);
    writeStoredConsent({ accepted: true, categories: resolveCategories(grantAnalytics) });
    if (grantAnalytics) updateAnalyticsConsent('granted');
    setIsPreferencesVisible(false);
    setShouldShowBanner(false);
  };

  const denyConsent = (): void => {
    writeStoredConsent({ accepted: false, categories: [] });
    setIsPreferencesVisible(true);
    setShouldShowBanner(true);
    updateAnalyticsConsent('denied');
    window.location.reload();
  };

  return {
    shouldShowBanner,
    acceptConsent: (onlyRequired = false) => accept(!onlyRequired && allowAnalytics),
    acceptConsentAll: () => accept(true),
    denyConsent,
    isPreferencesVisible,
    setIsPreferencesVisible,
    handleAnalyticsChange: (e) => setAllowAnalytics(e.target.checked),
    allowAnalytics,
  };
}
