import { env } from 'src/config/env';
import type { ProjectsRepository } from '../application/projectsRepository';
import type { ProjectsCatalogInput } from '../domain/projectsTypes';
import { resolveBookingHref } from '../domain/projectsValidation';
import { PROJECTS_CATALOG_DATA } from './projectsCatalogData';

export const staticProjectsRepository: ProjectsRepository = {
  async loadCatalog(): Promise<ProjectsCatalogInput> {
    const bookingHref = resolveBookingHref(env.SERVICES_BOOKING_URL);
    const isExternalBooking = bookingHref.startsWith('https://');

    return {
      ...PROJECTS_CATALOG_DATA,
      collaborationBridge: {
        ...PROJECTS_CATALOG_DATA.collaborationBridge,
        secondaryCta: {
          ...PROJECTS_CATALOG_DATA.collaborationBridge.secondaryCta,
          href: bookingHref,
          external: isExternalBooking,
        },
      },
    };
  },
};
