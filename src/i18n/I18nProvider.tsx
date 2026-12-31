'use client';

import { createContext, useContext, useMemo, type JSX, type ReactNode } from 'react';
import { esDictionary } from './dictionaries/es';
import { getLocalizedPath, localizeHref, switchLocalePath } from './routing';
import { DEFAULT_LOCALE, type ClientDictionary, type Locale, type RouteKey } from './types';

export interface I18nContextValue {
  readonly locale: Locale;
  readonly t: ClientDictionary;
  readonly pathFor: (route: RouteKey, subPath?: string) => string;
  readonly localizeHref: (href: string) => string;
  readonly switchPath: (pathname: string, targetLocale: Locale) => string;
}

const defaultContextValue: I18nContextValue = {
  locale: DEFAULT_LOCALE,
  t: esDictionary,
  pathFor: (route, subPath) => getLocalizedPath(route, DEFAULT_LOCALE, subPath),
  localizeHref: (href) => localizeHref(href, DEFAULT_LOCALE),
  switchPath: switchLocalePath,
};

const I18nContext = createContext<I18nContextValue>(defaultContextValue);

interface I18nProviderProps {
  readonly locale: Locale;
  readonly dictionary: ClientDictionary;
  readonly children: ReactNode;
}

export function I18nProvider({ locale, dictionary, children }: I18nProviderProps): JSX.Element {
  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      t: dictionary,
      pathFor: (route, subPath) => getLocalizedPath(route, locale, subPath),
      localizeHref: (href) => localizeHref(href, locale),
      switchPath: switchLocalePath,
    }),
    [locale, dictionary],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
