import type { Metadata } from 'next';
import type { JSX, ReactNode } from 'react';
import { getDictionary } from 'src/i18n/getDictionary';
import { buildPageMetadata } from 'src/i18n/metadata';
import { isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';

interface ServiciosLayoutProps {
  readonly children: ReactNode;
  readonly params: Promise<{ readonly locale: string }>;
}

export async function generateMetadata({ params }: ServiciosLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const { servicesPage, nav } = getDictionary(resolvedLocale);

  return buildPageMetadata({
    route: 'services',
    locale: resolvedLocale,
    title: servicesPage.metaTitle,
    description: servicesPage.metaDescription,
    eyebrow: nav.services,
  });
}

export default function ServiciosLayout({ children }: ServiciosLayoutProps): JSX.Element {
  return <>{children}</>;
}
