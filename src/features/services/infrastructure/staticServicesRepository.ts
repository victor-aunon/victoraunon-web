import { env } from 'src/config/env';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';
import type {
  ServicesRepository,
  ServicesRepositoryReadResult,
} from '../application/servicesRepository';
import { SERVICES_CATALOG_BASE } from './servicesCatalogData';
import { SERVICES_CATALOG_BASE_EN } from './servicesCatalogData.en';

export function createStaticServicesRepository(
  bookingUrlOverride?: string,
  locale: Locale = DEFAULT_LOCALE,
): ServicesRepository {
  const baseCatalog = locale === 'en' ? SERVICES_CATALOG_BASE_EN : SERVICES_CATALOG_BASE;

  return {
    async readCatalog(): Promise<ServicesRepositoryReadResult> {
      const configuredBookingUrl = bookingUrlOverride ?? env.SERVICES_BOOKING_URL;
      return {
        status: 'ok',
        rawCatalog: {
          ...baseCatalog,
          contactProfile: {
            ...baseCatalog.contactProfile,
            bookingUrl: configuredBookingUrl || baseCatalog.contactProfile.bookingUrl,
          },
        },
      };
    },
  };
}

export const staticServicesRepository: ServicesRepository = createStaticServicesRepository();
