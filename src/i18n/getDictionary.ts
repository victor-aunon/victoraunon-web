import { enDictionary } from './dictionaries/en';
import { esDictionary } from './dictionaries/es';
import type { Dictionary, Locale } from './types';

const DICTIONARIES: Record<Locale, Dictionary> = {
  es: esDictionary,
  en: enDictionary,
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
