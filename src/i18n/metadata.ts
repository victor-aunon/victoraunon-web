import { siteConfig } from 'app/commonMetadata';
import { getLocalizedPath } from './routing';
import type { Locale, RouteKey } from './types';

export interface LocalizedAlternates {
  readonly canonical: string;
  readonly languages: {
    readonly es: string;
    readonly en: string;
    readonly 'x-default': string;
  };
}

export function getOpenGraphLocale(locale: Locale): string {
  return locale === 'en' ? 'en_US' : 'es_ES';
}

export function buildLocalizedAlternates(
  route: RouteKey,
  locale: Locale,
  subPath = '',
): LocalizedAlternates {
  const origin = `https://${siteConfig.website}`;
  const esPath = getLocalizedPath(route, 'es', subPath);
  const enPath = getLocalizedPath(route, 'en', subPath);
  const canonicalPath = locale === 'en' ? enPath : esPath;

  return {
    canonical: `${origin}${canonicalPath === '/' ? '' : canonicalPath}`,
    languages: {
      es: `${origin}${esPath === '/' ? '' : esPath}`,
      en: `${origin}${enPath}`,
      'x-default': `${origin}${esPath === '/' ? '' : esPath}`,
    },
  };
}
