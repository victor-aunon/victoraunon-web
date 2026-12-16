'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { JSX } from 'react';
import { useI18n } from 'src/i18n/I18nProvider';
import { SUPPORTED_LOCALES, type Locale } from 'src/i18n/types';

export default function LanguageSwitcher(): JSX.Element {
  const { locale, t, switchPath } = useI18n();
  const pathname = usePathname() ?? '/';

  return (
    <div
      role="group"
      aria-label={t.common.languageSwitcherLabel}
      className="inline-flex items-center rounded-lg border border-outline-variant/40 bg-surface-container-low p-0.5 font-mono text-xs"
    >
      {SUPPORTED_LOCALES.map((targetLocale: Locale) => {
        const isActive = targetLocale === locale;
        const href = switchPath(pathname, targetLocale);
        const ariaLabel = targetLocale === 'es' ? t.common.switchToEs : t.common.switchToEn;

        return (
          <Link
            key={targetLocale}
            href={href}
            hrefLang={targetLocale}
            aria-label={ariaLabel}
            aria-current={isActive ? 'true' : undefined}
            className={
              isActive
                ? 'rounded-md bg-surface-container-high px-2 py-1 text-primary font-medium transition-colors'
                : 'rounded-md px-2 py-1 text-on-surface-variant hover:text-on-surface transition-colors'
            }
          >
            {targetLocale.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}
