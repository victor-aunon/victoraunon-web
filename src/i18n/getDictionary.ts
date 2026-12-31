import { enDictionary } from './dictionaries/en';
import { esDictionary } from './dictionaries/es';
import type { ClientDictionary, Dictionary, Locale } from './types';

const DICTIONARIES: Record<Locale, Dictionary> = {
  es: esDictionary,
  en: enDictionary,
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}

export function pickClientDictionary(dictionary: Dictionary): ClientDictionary {
  return {
    common: {
      languageSwitcherLabel: dictionary.common.languageSwitcherLabel,
      switchToEs: dictionary.common.switchToEs,
      switchToEn: dictionary.common.switchToEn,
    },
    nav: dictionary.nav,
    home: {
      filterAriaLabel: dictionary.home.filterAriaLabel,
    },
    contactPage: {
      eyebrow: dictionary.contactPage.eyebrow,
      errorTitle: dictionary.contactPage.errorTitle,
      errorDescription: dictionary.contactPage.errorDescription,
      errorRetry: dictionary.contactPage.errorRetry,
    },
  };
}
