import type { JSX } from 'react';
import { loadAboutView } from 'lib/aboutView';
import { isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';
import AboutErrorState from 'src/features/about/ui/AboutErrorState';
import EditorialAboutView from 'src/features/about/ui/EditorialAboutView';

interface SobreMiPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export default async function SobreMiPage({ params }: SobreMiPageProps): Promise<JSX.Element> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const result = await loadAboutView(resolvedLocale);

  if (result.status !== 'ok') {
    return <AboutErrorState />;
  }

  return <EditorialAboutView data={result.data} />;
}
