import type { JSX, ReactNode } from 'react';
import type { Metadata } from 'next';
import { commonMetadata, siteConfig } from 'app/commonMetadata';

const pageTitle = `Servicios y Tarifas · ${siteConfig.name}`;
const pageDescription =
  'Consultoría de ingeniería, auditorías de rendimiento, sprints de arquitectura y prototipado, acompañamiento fractional y AI Partner con trato directo de ingeniero a fundador.';

export const metadata: Metadata = {
  ...commonMetadata,
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: `https://${siteConfig.website}/services`,
  },
  openGraph: {
    ...commonMetadata.openGraph,
    title: pageTitle,
    description: pageDescription,
    url: `https://${siteConfig.website}/services`,
  },
};

export default function ServicesLayout({ children }: { children: ReactNode }): JSX.Element {
  return <>{children}</>;
}
