import { env } from 'src/config/env';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';
import type { ProjectsRepository } from '../application/projectsRepository';
import type { ProjectsCatalogInput } from '../domain/projectsTypes';
import { resolveBookingHref } from '../domain/projectsValidation';
import { PROJECTS_CATALOG_DATA } from './projectsCatalogData';
import { PROJECTS_CATALOG_DATA_EN } from './projectsCatalogData.en';

export function createStaticProjectsRepository(
  locale: Locale = DEFAULT_LOCALE,
): ProjectsRepository {
  const baseCatalog = locale === 'en' ? PROJECTS_CATALOG_DATA_EN : PROJECTS_CATALOG_DATA;

  return {
    async loadCatalog(): Promise<ProjectsCatalogInput> {
      const bookingHref = resolveBookingHref(env.SERVICES_BOOKING_URL);
      const isExternalBooking = bookingHref.startsWith('https://');
      const resolvedHref =
        isExternalBooking || locale === DEFAULT_LOCALE
          ? bookingHref
          : bookingHref === '/contacto' || bookingHref === '/contact'
            ? '/en/contact'
            : bookingHref;

      return {
        ...baseCatalog,
        collaborationBridge: {
          ...baseCatalog.collaborationBridge,
          secondaryCta: {
            ...baseCatalog.collaborationBridge.secondaryCta,
            href: resolvedHref,
            external: isExternalBooking,
          },
        },
      };
    },
  };
}

export const staticProjectsRepository: ProjectsRepository = createStaticProjectsRepository('es');
