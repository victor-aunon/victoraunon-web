import { ContactForm } from 'components/ContactForm';
import { env } from 'src/config/env';
import { commonMetadata, commonMetaOpenGraph } from 'app/commonMetadata';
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

  return (
    <>
      <div style={{ margin: '2rem auto 0 auto', width: '90%' }}>
        <h1>{contactPage.title}</h1>
        <p>{contactPage.subtitle}</p>
      </div>
      <ContactForm formId={env.FORM_ID} reCaptchaSiteKey={env.RECAPTCHA_SITE_KEY} />
    </>
  );
}
