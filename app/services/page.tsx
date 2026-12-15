import type { JSX } from 'react';
import { loadServicesView } from 'lib/servicesView';
import EditorialServicesView from 'src/features/services/ui/EditorialServicesView';
import ServicesErrorState from 'src/features/services/ui/ServicesErrorState';

export default async function ServicesPage(): Promise<JSX.Element> {
  const result = await loadServicesView();

  if (result.status !== 'ok') {
    return <ServicesErrorState />;
  }

  return <EditorialServicesView data={result.data} />;
}
