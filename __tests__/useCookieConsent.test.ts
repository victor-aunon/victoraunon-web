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
  beforeEach(() => {
    mockSetCookie.mockClear();
    mockHasCookie.mockReset();
    mockHasCookie.mockReturnValue(false);
    mockGetCookie.mockReset();
  });

  it('shows the banner by default when no consent cookie exists', () => {
    const { result } = renderHook(() => useCookieConsent());
    expect(result.current.shouldShowBanner).toBe(true);
    expect(result.current.allowComments).toBe(false);
  });

  it('acceptConsentAll persists required+comments cookie and enables Disqus comments', () => {
    const { result } = renderHook(() => useCookieConsent());

    act(() => {
      result.current.acceptConsentAll();
    });

    expect(result.current.shouldShowBanner).toBe(false);
    expect(result.current.allowComments).toBe(true);
    expect(mockSetCookie).toHaveBeenCalledWith(
      'cookieConsent',
      { accepted: true, categories: ['required', 'comments'] },
      expect.objectContaining({ maxAge: 60 * 60 * 24 * 30 * 3 }),
    );
  });

  it('acceptConsent(true) persists only required cookies without enabling comments', () => {
    const { result } = renderHook(() => useCookieConsent());

    act(() => {
      result.current.acceptConsent(true);
    });

    expect(result.current.shouldShowBanner).toBe(false);
    expect(result.current.allowComments).toBe(false);
    expect(mockSetCookie).toHaveBeenCalledWith(
      'cookieConsent',
      { accepted: true, categories: ['required'] },
      expect.objectContaining({ maxAge: 60 * 60 * 24 * 30 * 3 }),
    );
  });
});
