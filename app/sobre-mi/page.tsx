import type { JSX } from 'react';
import { loadAboutView } from 'lib/aboutView';
import AboutErrorState from 'src/features/about/ui/AboutErrorState';
import EditorialAboutView from 'src/features/about/ui/EditorialAboutView';

export default async function SobreMiPage(): Promise<JSX.Element> {
  const result = await loadAboutView();

  if (result.status !== 'ok') {
    return <AboutErrorState />;
  }

  return <EditorialAboutView data={result.data} />;
}
