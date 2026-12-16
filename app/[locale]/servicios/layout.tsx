import type { Metadata } from 'next';
import type { JSX, ReactNode } from 'react';
import { commonMetadata, commonMetaOpenGraph } from 'app/commonMetadata';
import { getDictionary } from 'src/i18n/getDictionary';
import { buildLocalizedAlternates, getOpenGraphLocale } from 'src/i18n/metadata';
import { isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';

interface ServiciosLayoutProps {
  readonly children: ReactNode;
  readonly params: Promise<{ readonly locale: string }>;
}

export async function generateMetadata({ params }: ServiciosLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const { servicesPage } = getDictionary(resolvedLocale);
  const alternates = buildLocalizedAlternates('services', resolvedLocale);

  return {
    ...commonMetadata,
    title: servicesPage.metaTitle,
    description: servicesPage.metaDescription,
    alternates,
    openGraph: {
      ...commonMetaOpenGraph,
      title: servicesPage.metaTitle,
      description: servicesPage.metaDescription,
      url: String(alternates.canonical ?? ''),
      locale: getOpenGraphLocale(resolvedLocale),
    },
  };
}

export default function ServiciosLayout({ children }: ServiciosLayoutProps): JSX.Element {
  return <>{children}</>;
}
