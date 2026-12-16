import type { Metadata } from 'next';
import type { JSX, ReactNode } from 'react';
import { getAboutPageMetadata } from 'lib/aboutView';
import { isValidLocale } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';

interface SobreMiLayoutProps {
  readonly children: ReactNode;
  readonly params: Promise<{ readonly locale: string }>;
}

export async function generateMetadata({ params }: SobreMiLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  return getAboutPageMetadata(resolvedLocale);
}

export default function SobreMiLayout({ children }: SobreMiLayoutProps): JSX.Element {
  return <>{children}</>;
}
