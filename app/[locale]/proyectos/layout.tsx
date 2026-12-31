import type { Metadata } from 'next';
import type { JSX, ReactNode } from 'react';
import { getDictionary } from 'src/i18n/getDictionary';
import { buildPageMetadata } from 'src/i18n/metadata';
import { isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';

interface ProyectosLayoutProps {
  readonly children: ReactNode;
  readonly params: Promise<{ readonly locale: string }>;
}

export async function generateMetadata({ params }: ProyectosLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const { projectsPage, nav } = getDictionary(resolvedLocale);

  return buildPageMetadata({
    route: 'projects',
    locale: resolvedLocale,
    title: projectsPage.metaTitle,
    description: projectsPage.metaDescription,
    eyebrow: nav.projects,
  });
}

export default function ProyectosLayout({ children }: ProyectosLayoutProps): JSX.Element {
  return <>{children}</>;
}
