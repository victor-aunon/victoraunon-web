import { commonMetadata, commonMetaOpenGraph } from 'app/commonMetadata';
import { env } from 'src/config/env';
import EditorialContactView from 'src/features/contact/ui/EditorialContactView';
import { getDictionary } from 'src/i18n/getDictionary';
import { buildLocalizedAlternates, getOpenGraphLocale } from 'src/i18n/metadata';
import { isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';
import type { Metadata } from 'next';
import type { JSX } from 'react';

interface ContactPageProps {
  readonly params: Promise<{ readonly locale: string }>;
}

export async function generateMetadata({ params }: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const { contactPage } = getDictionary(resolvedLocale);
  const alternates = buildLocalizedAlternates('contact', resolvedLocale);

  return {
    ...commonMetadata,
    title: contactPage.metaTitle,
    description: contactPage.metaDescription,
    alternates,
    openGraph: {
      ...commonMetaOpenGraph,
      url: String(alternates.canonical ?? ''),
      title: contactPage.metaTitle,
      description: contactPage.metaDescription,
      locale: getOpenGraphLocale(resolvedLocale),
    },
  };
}

export default async function Contact({ params }: ContactPageProps): Promise<JSX.Element> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const { contactPage } = getDictionary(resolvedLocale);

  return <EditorialContactView copy={contactPage} bookingUrl={env.SERVICES_BOOKING_URL} />;
}
