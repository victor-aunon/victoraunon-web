import '../globals.css';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import type { JSX, ReactNode } from 'react';
import type { Metadata } from 'next';
import { env } from 'src/config/env';
import { getDictionary } from 'src/i18n/getDictionary';
import { I18nProvider } from 'src/i18n/I18nProvider';
import { buildLocalizedAlternates, getOpenGraphLocale } from 'src/i18n/metadata';
import { isValidLocale } from 'src/i18n/routing';
import { SUPPORTED_LOCALES, type Locale } from 'src/i18n/types';
import Providers from '../Providers';
import { epilogue, jetbrainsMono, newsreader, openSans } from '../fonts';
import { CookieBanner } from 'components/Cookies';
import { Footer } from 'components/Footer';
import { Header } from 'components/Header';
import { commonMetadata, commonMetaOpenGraph, siteConfig } from '../commonMetadata';

interface LocaleLayoutProps {
  readonly children: ReactNode;
  readonly params: Promise<{ readonly locale: string }>;
}

export function generateStaticParams(): { locale: Locale }[] {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : 'es';
  const dictionary = getDictionary(resolvedLocale);

  return {
    ...commonMetadata,
    title: dictionary.common.siteName,
    description: dictionary.footer.tagline,
    alternates: buildLocalizedAlternates('home', resolvedLocale),
    openGraph: {
      ...commonMetaOpenGraph,
      title: dictionary.common.siteName,
      description: dictionary.footer.tagline,
      locale: getOpenGraphLocale(resolvedLocale),
    },
  };
}

export default async function LocaleRootLayout({
  children,
  params,
}: LocaleLayoutProps): Promise<JSX.Element> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);
  const { siteImage, website } = siteConfig;
  const fontVariables = [
    newsreader.variable,
    epilogue.variable,
    jetbrainsMono.variable,
    openSans.variable,
  ].join(' ');

  return (
    <html lang={locale} className={`dark ${fontVariables}`}>
      <head>
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: `{
          "@context": "https://schema.org",
          "@type": "Organization",
          "url": "https://${website}",
          "logo": "${siteImage}"
        }`,
          }}
        />
        {env.UMAMI_SCRIPT_URL && env.UMAMI_WEBSITE_ID ? (
          <Script
            id="umami-analytics"
            src={env.UMAMI_SCRIPT_URL}
            data-website-id={env.UMAMI_WEBSITE_ID}
            data-domains={`${website},www.${website}`}
            data-errors="true"
            strategy="afterInteractive"
          />
        ) : null}
      </head>
      <Providers>
        <I18nProvider locale={locale} dictionary={dictionary}>
          <body className="bg-background font-sans text-on-surface antialiased selection:bg-primary/20 selection:text-primary">
            <div
              aria-hidden="true"
              className="atelier-ambient-glow pointer-events-none fixed inset-0 z-0"
            />
            <Header locale={locale} dictionary={dictionary} />
            <main className="relative z-10 w-full flex-1 pt-24 pb-16">
              <div className="max-w-6xl mx-auto px-5 md:px-12">{children}</div>
            </main>
            <Footer locale={locale} dictionary={dictionary} />
            <CookieBanner />
          </body>
        </I18nProvider>
      </Providers>
    </html>
  );
}
