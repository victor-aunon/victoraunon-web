import type { Metadata } from 'next';
import { commonMetadata, commonMetaOpenGraph, siteConfig } from 'app/commonMetadata';
import { getAboutView } from 'src/features/about/application/getAboutView';
import type { AboutViewResult } from 'src/features/about/domain/aboutTypes';
import { StaticAboutRepository } from 'src/features/about/infrastructure/staticAboutRepository';

const ABOUT_DESCRIPTION =
  'Trayectoria, principios de ingeniería y stack técnico de Víctor Auñón: de doctor en Ingeniería Mecánica en la UPV a Senior FullStack Developer especializado en TypeScript, React, Next.js, inferencia local y routing de modelos de IA.';

const defaultRepository = new StaticAboutRepository();

export async function loadAboutView(): Promise<AboutViewResult> {
  return getAboutView(defaultRepository);
}

export function getAboutPageMetadata(): Metadata {
  const canonicalUrl = `https://${siteConfig.website}/sobre-mi`;
  const title = `${siteConfig.name} — Sobre mí y trayectoria`;

  return {
    ...commonMetadata,
    title,
    description: ABOUT_DESCRIPTION,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      ...commonMetaOpenGraph,
      url: canonicalUrl,
      title,
      description: ABOUT_DESCRIPTION,
    },
  };
}
