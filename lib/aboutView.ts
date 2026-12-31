import type { Metadata } from 'next';
import { getAboutView } from 'src/features/about/application/getAboutView';
import type { AboutViewResult } from 'src/features/about/domain/aboutTypes';
import { ABOUT_PROFILE_DATA_EN } from 'src/features/about/infrastructure/aboutProfileData.en';
import { StaticAboutRepository } from 'src/features/about/infrastructure/staticAboutRepository';
import { getDictionary } from 'src/i18n/getDictionary';
import { buildPageMetadata } from 'src/i18n/metadata';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';

const esRepository = new StaticAboutRepository();
const enRepository = new StaticAboutRepository(ABOUT_PROFILE_DATA_EN);

export async function loadAboutView(locale: Locale = DEFAULT_LOCALE): Promise<AboutViewResult> {
  return getAboutView(locale === 'en' ? enRepository : esRepository);
}

export function getAboutPageMetadata(locale: Locale = DEFAULT_LOCALE): Metadata {
  const { aboutPage, nav } = getDictionary(locale);

  return buildPageMetadata({
    route: 'about',
    locale,
    title: aboutPage.metaTitle,
    description: aboutPage.metaDescription,
    eyebrow: nav.about,
    ogType: 'profile',
  });
}
