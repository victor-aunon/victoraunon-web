import { commonMetadata, commonMetaOpenGraph } from 'app/commonMetadata';
import { getDictionary } from 'src/i18n/getDictionary';
import { buildLocalizedAlternates, getOpenGraphLocale } from 'src/i18n/metadata';
import { isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';
import type { Metadata } from 'next';
import type { ReactNode, JSX } from 'react';

interface CookiesLayoutProps {
  readonly children: ReactNode;
  readonly params: Promise<{ readonly locale: string }>;
}

export async function generateMetadata({ params }: CookiesLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const { cookiesPage } = getDictionary(resolvedLocale);
  const alternates = buildLocalizedAlternates('cookies', resolvedLocale);

  return {
    ...commonMetadata,
    title: cookiesPage.metaTitle,
    description: cookiesPage.metaDescription,
    alternates,
    robots: 'noindex, nofollow, noarchive',
    openGraph: {
      ...commonMetaOpenGraph,
      url: String(alternates.canonical ?? ''),
      title: cookiesPage.metaTitle,
      description: cookiesPage.metaDescription,
      locale: getOpenGraphLocale(resolvedLocale),
    },
  };
}

export default function Layout({ children }: CookiesLayoutProps): JSX.Element {
  return <>{children}</>;
}
