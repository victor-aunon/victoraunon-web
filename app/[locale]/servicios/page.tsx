import type { JSX } from 'react';
import { loadServicesView } from 'lib/servicesView';
import { isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';
import EditorialServicesView from 'src/features/services/ui/EditorialServicesView';
import ServicesErrorState from 'src/features/services/ui/ServicesErrorState';

interface ServiciosPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export default async function ServiciosPage({ params }: ServiciosPageProps): Promise<JSX.Element> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const result = await loadServicesView(resolvedLocale);

  if (result.status !== 'ok') {
    return <ServicesErrorState />;
  }

  return <EditorialServicesView data={result.data} />;
}
