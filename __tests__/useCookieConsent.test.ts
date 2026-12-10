import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';

const mockSetCookie = vi.fn();
const mockHasCookie = vi.fn(() => false);
const mockGetCookie = vi.fn<() => string | undefined>(() => undefined);

vi.mock('cookies-next', () => ({
  setCookie: (...args: unknown[]) => mockSetCookie(...args),
  hasCookie: () => mockHasCookie(),
  getCookie: () => mockGetCookie(),
}));

import useCookieConsent from 'hooks/useCookieConsent';

describe('useCookieConsent', () => {
  const mockGtag = vi.fn();

  beforeEach(() => {
    mockSetCookie.mockClear();
    mockHasCookie.mockReset();
    mockHasCookie.mockReturnValue(false);
    mockGetCookie.mockReset();
    mockGtag.mockClear();
    window.dataLayer = [{ gtagfun: mockGtag }];
  });

  it('shows the banner by default when no consent cookie exists', () => {
    const { result } = renderHook(() => useCookieConsent());
    expect(result.current.shouldShowBanner).toBe(true);
    expect(result.current.allowAnalytics).toBe(false);
  });

  it('acceptConsentAll persists required+analytics cookie and grants analytics_storage', () => {
    const { result } = renderHook(() => useCookieConsent());

    act(() => {
      result.current.acceptConsentAll();
    });

    expect(result.current.shouldShowBanner).toBe(false);
    expect(result.current.allowAnalytics).toBe(true);
    expect(mockSetCookie).toHaveBeenCalledWith(
      'cookieConsent',
      { accepted: true, categories: ['required', 'analytics'] },
      expect.objectContaining({ maxAge: 60 * 60 * 24 * 30 * 3 }),
    );
    expect(mockGtag).toHaveBeenCalledWith('consent', 'update', {
      ad_storage: 'denied',
      analytics_storage: 'granted',
    });
  });

  it('acceptConsent(true) persists only required cookies without granting analytics', () => {
    const { result } = renderHook(() => useCookieConsent());

    act(() => {
      result.current.acceptConsent(true);
    });

    expect(result.current.shouldShowBanner).toBe(false);
    expect(mockSetCookie).toHaveBeenCalledWith(
      'cookieConsent',
      { accepted: true, categories: ['required'] },
      expect.objectContaining({ maxAge: 60 * 60 * 24 * 30 * 3 }),
    );
    expect(mockGtag).not.toHaveBeenCalled();
  });
});
