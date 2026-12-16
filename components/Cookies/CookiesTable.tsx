'use client';

import { getCookiesForLocale } from 'app/[locale]/cookies/cookies';
import { useI18n } from 'src/i18n/I18nProvider';

import type { JSX } from 'react';

interface CookiesTableProps {
  cookieType?: string;
}

const HEADERS = {
  es: {
    cookie: 'Cookie',
    purpose: 'Finalidad',
    expiry: 'Caducidad',
    type: 'Tipo',
  },
  en: {
    cookie: 'Cookie',
    purpose: 'Purpose',
    expiry: 'Expiry',
    type: 'Type',
  },
} as const;

export default function CookiesTable(props: CookiesTableProps): JSX.Element {
  const { locale } = useI18n();
  const headers = HEADERS[locale];
  const entries = getCookiesForLocale(locale);

  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-outline-variant/35 bg-surface-container-lowest">
      <table className="w-full text-left border-collapse">
        <thead className="bg-surface-container-high border-b border-outline-variant/35 font-mono text-xs uppercase tracking-wider text-primary">
          <tr>
            <th className="px-4 py-3 font-medium w-40">{headers.cookie}</th>
            <th className="px-4 py-3 font-medium w-1/2 min-w-64">{headers.purpose}</th>
            <th className="px-4 py-3 font-medium w-36">{headers.expiry}</th>
            <th className="px-4 py-3 font-medium w-36">{headers.type}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant/20 font-sans text-sm text-on-surface-variant">
          {entries
            .filter((cookie) =>
              props.cookieType !== undefined
                ? cookie.typeSlug === props.cookieType
                : cookie.typeSlug,
            )
            .map((cookie) => (
              <tr
                className="even:bg-surface-container/40 hover:bg-surface-container-high/40 transition-colors"
                key={cookie.name}
              >
                <td className="px-4 py-3 align-top font-mono text-xs text-on-surface break-words">
                  {cookie.name}
                </td>
                <td className="px-4 py-3 align-top leading-relaxed">{cookie.description}</td>
                <td className="px-4 py-3 align-top font-mono text-xs leading-relaxed">
                  {cookie.persistence}
                </td>
                <td className="px-4 py-3 align-top text-xs leading-relaxed">{cookie.type}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
