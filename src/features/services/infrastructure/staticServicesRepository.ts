import { env } from 'src/config/env';
import type {
  ServicesRepository,
  ServicesRepositoryReadResult,
} from '../application/servicesRepository';
import { SERVICES_CATALOG_BASE } from './servicesCatalogData';

export function createStaticServicesRepository(bookingUrlOverride?: string): ServicesRepository {
  return {
    async readCatalog(): Promise<ServicesRepositoryReadResult> {
      const configuredBookingUrl = bookingUrlOverride ?? env.SERVICES_BOOKING_URL;
      return {
        status: 'ok',
        rawCatalog: {
          ...SERVICES_CATALOG_BASE,
          contactProfile: {
            ...SERVICES_CATALOG_BASE.contactProfile,
            bookingUrl: configuredBookingUrl || SERVICES_CATALOG_BASE.contactProfile.bookingUrl,
          },
        },
      };
    },
  };
}

export const staticServicesRepository: ServicesRepository = createStaticServicesRepository();
