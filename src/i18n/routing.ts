import { DEFAULT_LOCALE, SUPPORTED_LOCALES, type Locale, type RouteKey } from './types';

interface LocalizedSlugPair {
  readonly es: string;
  readonly en: string;
  readonly internal: string;
}

const LOCALIZED_SEGMENTS: readonly LocalizedSlugPair[] = [
  { es: 'proyectos', en: 'projects', internal: 'proyectos' },
  { es: 'servicios', en: 'services', internal: 'servicios' },
  { es: 'sobre-mi', en: 'about', internal: 'sobre-mi' },
  { es: 'contacto', en: 'contact', internal: 'contact' },
  { es: 'privacidad', en: 'privacy', internal: 'privacy' },
];

const ROUTE_SEGMENTS: Record<RouteKey, { readonly es: string; readonly en: string }> = {
  home: { es: '', en: '' },
  projects: { es: 'proyectos', en: 'projects' },
  services: { es: 'servicios', en: 'services' },
  about: { es: 'sobre-mi', en: 'about' },
  posts: { es: 'posts', en: 'posts' },
  contact: { es: 'contacto', en: 'contact' },
  cookies: { es: 'cookies', en: 'cookies' },
  legal: { es: 'legal', en: 'legal' },
  privacy: { es: 'privacidad', en: 'privacy' },
};

export type I18nRouteDecision =
  | { readonly action: 'redirect'; readonly destination: string; readonly status: 308 }
  | { readonly action: 'rewrite'; readonly destination: string }
  | { readonly action: 'next' };

export function isValidLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const withLeadingSlash = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return withLeadingSlash.length > 1 && withLeadingSlash.endsWith('/')
    ? withLeadingSlash.slice(0, -1)
    : withLeadingSlash;
}

function splitFirstSegment(pathname: string): { readonly first: string; readonly rest: string } {
  const normalized = normalizePathname(pathname);
  if (normalized === '/') return { first: '', rest: '' };
  const withoutSlash = normalized.slice(1);
  const slashIndex = withoutSlash.indexOf('/');
  if (slashIndex === -1) return { first: withoutSlash, rest: '' };
  return {
    first: withoutSlash.slice(0, slashIndex),
    rest: withoutSlash.slice(slashIndex),
  };
}

function findSegmentPair(segment: string): LocalizedSlugPair | undefined {
  return LOCALIZED_SEGMENTS.find((pair) => pair.es === segment || pair.en === segment);
}

export function getLocalizedPath(route: RouteKey, locale: Locale, subPath = ''): string {
  const segment = ROUTE_SEGMENTS[route][locale];
  const suffix = subPath ? (subPath.startsWith('/') ? subPath : `/${subPath}`) : '';
  const pathBody = segment ? `/${segment}${suffix}` : suffix || '/';

  if (locale === DEFAULT_LOCALE) {
    return pathBody;
  }

  return pathBody === '/' ? `/${locale}` : `/${locale}${pathBody}`;
}

export function localizeHref(href: string, locale: Locale): string {
  if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('#')) {
    return href;
  }

  const normalized = normalizePathname(href);
  const { first, rest } = splitFirstSegment(normalized);

  if (isValidLocale(first)) {
    return switchLocalePath(normalized, locale);
  }

  const pair = findSegmentPair(first);
  const localizedFirst = pair ? pair[locale] : first;
  const pathBody = localizedFirst ? `/${localizedFirst}${rest}` : '/';

  if (locale === DEFAULT_LOCALE) {
    return pathBody;
  }

  return pathBody === '/' ? `/${locale}` : `/${locale}${pathBody}`;
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const normalized = normalizePathname(pathname);
  const { first, rest } = splitFirstSegment(normalized);

  const withoutLocale = isValidLocale(first) ? rest || '/' : normalized;
  const inner = splitFirstSegment(withoutLocale);
  const pair = findSegmentPair(inner.first);
  const mappedFirst = pair ? pair[targetLocale] : inner.first;
  const pathBody = mappedFirst ? `/${mappedFirst}${inner.rest}` : '/';

  if (targetLocale === DEFAULT_LOCALE) {
    return pathBody;
  }

  return pathBody === '/' ? `/${targetLocale}` : `/${targetLocale}${pathBody}`;
}

function resolveDefaultLocalePrefix(rest: string): I18nRouteDecision {
  const inner = splitFirstSegment(rest || '/');
  const pair = findSegmentPair(inner.first);
  const canonicalFirst = pair ? pair.es : inner.first;
  const destination = canonicalFirst ? `/${canonicalFirst}${inner.rest}` : '/';
  return { action: 'redirect', destination, status: 308 };
}

function resolveEnglishLocalePath(rest: string): I18nRouteDecision {
  if (!rest || rest === '/') {
    return { action: 'next' };
  }

  const inner = splitFirstSegment(rest);
  const pair = findSegmentPair(inner.first);
  if (!pair) {
    return { action: 'next' };
  }

  if (inner.first === pair.es && pair.es !== pair.en) {
    return { action: 'redirect', destination: `/en/${pair.en}${inner.rest}`, status: 308 };
  }

  if (inner.first === pair.en && pair.en !== pair.internal) {
    return { action: 'rewrite', destination: `/en/${pair.internal}${inner.rest}` };
  }

  return { action: 'next' };
}

export function resolveI18nRoute(pathname: string): I18nRouteDecision {
  const normalized = normalizePathname(pathname);
  const { first, rest } = splitFirstSegment(normalized);

  if (first === DEFAULT_LOCALE) {
    return resolveDefaultLocalePrefix(rest);
  }

  if (first === 'en') {
    return resolveEnglishLocalePath(rest);
  }

  const pair = findSegmentPair(first);
  if (pair && first === pair.en && pair.en !== pair.es) {
    return { action: 'redirect', destination: `/en/${pair.en}${rest}`, status: 308 };
  }

  if (pair && first === pair.es && pair.es !== pair.internal) {
    return { action: 'rewrite', destination: `/${DEFAULT_LOCALE}/${pair.internal}${rest}` };
  }

  const rewriteDestination =
    normalized === '/' ? `/${DEFAULT_LOCALE}` : `/${DEFAULT_LOCALE}${normalized}`;
  return { action: 'rewrite', destination: rewriteDestination };
}
