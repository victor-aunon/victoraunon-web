import Link from 'next/link';
import type { JSX } from 'react';
import { getDictionary } from 'src/i18n/getDictionary';
import { getLocalizedPath } from 'src/i18n/routing';
import { DEFAULT_LOCALE, type Dictionary, type Locale } from 'src/i18n/types';

interface FooterProps {
  readonly locale?: Locale;
  readonly dictionary?: Dictionary;
}

export default function Footer({
  locale = DEFAULT_LOCALE,
  dictionary,
}: FooterProps = {}): JSX.Element {
  const t = dictionary ?? getDictionary(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 mt-auto w-full bg-surface-container-lowest border-t border-outline-variant/30 py-12">
      <div className="max-w-6xl mx-auto px-5 md:px-12 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5 max-w-md">
            <span className="font-sans text-lg font-semibold text-on-surface">
              {t.common.siteName}
            </span>
            <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          <nav aria-label={t.footer.ariaLabel}>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-outline">
              <li>
                <a
                  href="https://github.com/victor-aunon"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="hover:text-primary transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={`https://www.linkedin.com/in/angelaunon/?locale=${t.footer.linkedinLocale}`}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="hover:text-primary transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <Link
                  href={getLocalizedPath('posts', locale)}
                  className="hover:text-primary transition-colors"
                >
                  {t.footer.archive}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedPath('about', locale)}
                  className="hover:text-primary transition-colors"
                >
                  {t.footer.about}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedPath('legal', locale)}
                  className="hover:text-primary transition-colors"
                >
                  {t.footer.legal}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedPath('privacy', locale)}
                  className="hover:text-primary transition-colors"
                >
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link
                  href={getLocalizedPath('cookies', locale)}
                  className="hover:text-primary transition-colors"
                >
                  {t.footer.cookies}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-5 border-t border-outline-variant/20 font-mono text-xs text-outline">
          <p>{t.footer.colophon}</p>
          <p>{`${t.common.siteName} © ${year}`}</p>
        </div>
      </div>
    </footer>
  );
}
