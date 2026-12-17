'use client';

import { useEffect, useState } from 'react';
import { getCookie, hasCookie, setCookie } from 'cookies-next';

interface UseCookieConsent {
  acceptConsent: (onlyRequired?: boolean) => void;
  acceptConsentAll: () => void;
  denyConsent: () => void;
  isPreferencesVisible: boolean;
  setIsPreferencesVisible: React.Dispatch<React.SetStateAction<boolean>>;
  handleCommentsChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  allowComments: boolean;
  shouldShowBanner: boolean;
}

interface CookieConsent {
  accepted: boolean;
  categories: string[];
}

const THREE_MONTHS_SECONDS = 60 * 60 * 24 * 30 * 3;
const CONSENT_CHANGED_EVENT = 'cookie-consent-changed';

function readStoredConsent(): CookieConsent | undefined {
  if (!hasCookie('cookieConsent')) return undefined;
  const raw = getCookie('cookieConsent')?.valueOf();
  if (typeof raw !== 'string') return undefined;
  try {
    return JSON.parse(raw) as CookieConsent;
  } catch {
    return undefined;
  }
}

function writeStoredConsent(consent: CookieConsent): void {
  setCookie('cookieConsent', consent, { maxAge: THREE_MONTHS_SECONDS });
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT));
  }
}

function resolveCategories(includeComments: boolean): string[] {
  return includeComments ? ['required', 'comments'] : ['required'];
}

export default function useCookieConsent(): UseCookieConsent {
  const [shouldShowBanner, setShouldShowBanner] = useState(true);
  const [isPreferencesVisible, setIsPreferencesVisible] = useState(false);
  const [allowComments, setAllowComments] = useState(false);

  useEffect(() => {
    const syncFromCookie = (): void => {
      const stored = readStoredConsent();
      if (!stored) return;
      setShouldShowBanner(!stored.accepted);
      setAllowComments(stored.categories.includes('comments'));
    };

    syncFromCookie();
    window.addEventListener(CONSENT_CHANGED_EVENT, syncFromCookie);
    return () => {
      window.removeEventListener(CONSENT_CHANGED_EVENT, syncFromCookie);
    };
  }, []);

  const accept = (grantComments: boolean): void => {
    setAllowComments(grantComments);
    writeStoredConsent({ accepted: true, categories: resolveCategories(grantComments) });
    setIsPreferencesVisible(false);
    setShouldShowBanner(false);
  };

  const denyConsent = (): void => {
    writeStoredConsent({ accepted: false, categories: [] });
    setAllowComments(false);
    setIsPreferencesVisible(true);
    setShouldShowBanner(true);
    window.location.reload();
  };

  return {
    shouldShowBanner,
    acceptConsent: (onlyRequired = false) => accept(!onlyRequired && allowComments),
    acceptConsentAll: () => accept(true),
    denyConsent,
    isPreferencesVisible,
    setIsPreferencesVisible,
    handleCommentsChange: (e) => setAllowComments(e.target.checked),
    allowComments,
  };
}
