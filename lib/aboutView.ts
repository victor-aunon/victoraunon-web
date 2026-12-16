import type { Metadata } from 'next';
import { commonMetadata, commonMetaOpenGraph } from 'app/commonMetadata';
import { getAboutView } from 'src/features/about/application/getAboutView';
import type { AboutViewResult } from 'src/features/about/domain/aboutTypes';
import { ABOUT_PROFILE_DATA_EN } from 'src/features/about/infrastructure/aboutProfileData.en';
import { StaticAboutRepository } from 'src/features/about/infrastructure/staticAboutRepository';
import { getDictionary } from 'src/i18n/getDictionary';
import { buildLocalizedAlternates, getOpenGraphLocale } from 'src/i18n/metadata';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';

const esRepository = new StaticAboutRepository();
const enRepository = new StaticAboutRepository(ABOUT_PROFILE_DATA_EN);

export async function loadAboutView(locale: Locale = DEFAULT_LOCALE): Promise<AboutViewResult> {
  return getAboutView(locale === 'en' ? enRepository : esRepository);
}

export function getAboutPageMetadata(locale: Locale = DEFAULT_LOCALE): Metadata {
  const { aboutPage } = getDictionary(locale);
  const alternates = buildLocalizedAlternates('about', locale);

  return {
    ...commonMetadata,
    title: aboutPage.metaTitle,
    description: aboutPage.metaDescription,
    alternates,
    openGraph: {
      ...commonMetaOpenGraph,
      url: String(alternates.canonical ?? ''),
      title: aboutPage.metaTitle,
      description: aboutPage.metaDescription,
      locale: getOpenGraphLocale(locale),
    },
  };
}
