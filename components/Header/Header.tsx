import Image from 'next/image';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import type { JSX } from 'react';
import { Social } from 'components/Social';
import { Sheet, SheetContent, SheetFooter, SheetTrigger } from 'components/ui/sheet';
import { getDictionary } from 'src/i18n/getDictionary';
import { getLocalizedPath } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Dictionary, type Locale } from 'src/i18n/types';
import HeaderNav from './HeaderNav';
import LanguageSwitcher from './LanguageSwitcher';

interface HeaderProps {
  readonly locale?: Locale;
  readonly dictionary?: Dictionary;
}

export default function Header({
  locale = DEFAULT_LOCALE,
  dictionary,
}: HeaderProps = {}): JSX.Element {
  const t = dictionary ?? getDictionary(locale);
  const imageSize = 56;

  return (
    <header className="atelier-header sticky top-0 z-50 w-full bg-surface/85 backdrop-blur-md border-b border-outline-variant/30">
      <div className="h-20 w-full max-w-6xl mx-auto px-5 md:px-12 flex items-center justify-between gap-4">
        <Link
          href={getLocalizedPath('home', locale)}
          className="group flex items-center gap-3 transition-opacity hover:opacity-90"
        >
          <span className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border border-primary-container/40 shadow-sm shrink-0 block">
            <Image
              src={`https://github.com/victor-aunon.png?size=${imageSize * 3}`}
              width={imageSize}
              height={imageSize}
              alt={t.common.authorPhotoAlt}
              className="w-full h-full object-cover object-center origin-center scale-140"
            />
          </span>
          <span
            id="site-name"
            className="font-sans text-base md:text-lg font-medium tracking-tight text-on-surface"
          >
            <span className="text-outline font-normal mr-1.5">·</span>
            <span className="text-primary-container group-hover:text-primary transition-colors">
              {t.common.siteName}
            </span>
          </span>
        </Link>

        <HeaderNav variant="desktop" />

        <div className="flex items-center gap-3">
          <LanguageSwitcher />

          <Link
            href={getLocalizedPath('contact', locale)}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-surface-container-high border border-outline-variant/50 text-primary hover:bg-surface-bright hover:border-primary/40 font-mono text-xs tracking-wide transition-colors duration-200"
          >
            {t.nav.contactCta}
          </Link>

          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label={t.nav.openMenuAria}
                className="inline-flex md:hidden items-center justify-center p-2 rounded-lg bg-surface-container-low border border-outline-variant/40 text-on-surface-variant hover:text-primary transition-colors"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent className="flex flex-col bg-surface border-l border-outline-variant/40 w-72 px-6">
              <HeaderNav variant="mobile" />
              <div className="pb-4">
                <LanguageSwitcher />
              </div>
              <SheetFooter>
                <Social parent="navbar" />
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
