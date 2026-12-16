import type { Metadata } from 'next';
import type { JSX, ReactNode } from 'react';
import { getAboutPageMetadata } from 'lib/aboutView';

export const metadata: Metadata = getAboutPageMetadata();

export default function SobreMiLayout({ children }: { readonly children: ReactNode }): JSX.Element {
  return <>{children}</>;
}
