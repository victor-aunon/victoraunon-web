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
    <table className="w-full my-4">
      <thead className="text-indigo-400 text-xl font-semibold">
        <tr>
          <th>{headers.cookie}</th>
          <th>{headers.purpose}</th>
          <th>{headers.expiry}</th>
          <th>{headers.type}</th>
        </tr>
      </thead>
      <tbody>
        {entries
          .filter((cookie) =>
            props.cookieType !== undefined ? cookie.typeSlug === props.cookieType : cookie.typeSlug,
          )
          .map((cookie) => (
            <tr className="even:bg-gray-800" key={cookie.name}>
              <td className="p-[0.5rem]">{cookie.name}</td>
              <td className="p-[0.5rem]">{cookie.description}</td>
              <td className="p-[0.5rem]">{cookie.persistence}</td>
              <td className="p-[0.5rem]">{cookie.type}</td>
            </tr>
          ))}
      </tbody>
    </table>
  );
}
