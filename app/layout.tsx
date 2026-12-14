import './globals.css';
import Script from 'next/script';
import { env } from 'src/config/env';
import Providers from './Providers';
import { epilogue, jetbrainsMono, newsreader, openSans } from './fonts';
import { CookieBanner } from 'components/Cookies';
import { Footer } from 'components/Footer';
import { Header } from 'components/Header';
import { commonMetadata, siteConfig } from './commonMetadata';
import type { LayoutProps } from 'types/Layout';

import type { JSX } from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = commonMetadata;

export default async function RootLayout({ children }: LayoutProps): Promise<JSX.Element> {
  const { siteImage, website } = siteConfig;
  const fontVariables = [
    newsreader.variable,
    epilogue.variable,
    jetbrainsMono.variable,
    openSans.variable,
  ].join(' ');

  return (
    <html lang="es" className={`dark ${fontVariables}`}>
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
        <Script
          id="gtag"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}

              gtag('consent', 'default', {
                'ad_storage': 'denied',
                'analytics_storage': 'denied'
              });

              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtagfun':
              gtag});w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${env.GOOGLE_TAG_ID}');
            `,
          }}
        />
      </head>
      <Providers>
        <body className="bg-background font-sans text-on-surface antialiased selection:bg-primary/20 selection:text-primary">
          <div
            aria-hidden="true"
            className="atelier-ambient-glow pointer-events-none fixed inset-0 z-0"
          />
          <Header />
          <main className="relative z-10 w-full flex-1 pt-24 pb-16">
            <div className="max-w-6xl mx-auto px-5 md:px-12">{children}</div>
          </main>
          <Footer />
          <CookieBanner />
        </body>
      </Providers>
    </html>
  );
}
