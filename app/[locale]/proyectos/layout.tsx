import type { Metadata } from 'next';
import type { JSX, ReactNode } from 'react';
import { commonMetadata, commonMetaOpenGraph } from 'app/commonMetadata';
import { getDictionary } from 'src/i18n/getDictionary';
import { buildLocalizedAlternates, getOpenGraphLocale } from 'src/i18n/metadata';
import { isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';

interface ProyectosLayoutProps {
  readonly children: ReactNode;
  readonly params: Promise<{ readonly locale: string }>;
}

export async function generateMetadata({ params }: ProyectosLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const { projectsPage } = getDictionary(resolvedLocale);
  const alternates = buildLocalizedAlternates('projects', resolvedLocale);

  return {
    ...commonMetadata,
    title: projectsPage.metaTitle,
    description: projectsPage.metaDescription,
    alternates,
    openGraph: {
      ...commonMetaOpenGraph,
      title: projectsPage.metaTitle,
      description: projectsPage.metaDescription,
      url: String(alternates.canonical ?? ''),
      locale: getOpenGraphLocale(resolvedLocale),
    },
  };
}

export default function ProyectosLayout({ children }: ProyectosLayoutProps): JSX.Element {
  return <>{children}</>;
}
