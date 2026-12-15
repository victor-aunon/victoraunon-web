import type { Metadata } from 'next';
import type { JSX, ReactNode } from 'react';
import { commonMetadata, siteConfig } from 'app/commonMetadata';

const pageTitle = `Proyectos & Artefactos de Taller · ${siteConfig.name}`;
const pageDescription =
  'Selección de motores gráficos, arquitecturas local-first, sistemas de componentes con microfísica y herramientas de código abierto construidas por Víctor Auñón.';

export const metadata: Metadata = {
  ...commonMetadata,
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: `https://${siteConfig.website}/proyectos`,
  },
  openGraph: {
    ...commonMetadata.openGraph,
    title: pageTitle,
    description: pageDescription,
    url: `https://${siteConfig.website}/proyectos`,
  },
};

export default function ProyectosLayout({ children }: { children: ReactNode }): JSX.Element {
  return <>{children}</>;
}
