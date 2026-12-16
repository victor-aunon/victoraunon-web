import { getServicesView } from 'src/features/services/application/getServicesView';
import type { GetServicesViewResult } from 'src/features/services/application/servicesRepository';
import {
  createStaticServicesRepository,
  staticServicesRepository,
} from 'src/features/services/infrastructure/staticServicesRepository';
import { DEFAULT_LOCALE, type Locale } from 'src/i18n/types';

const enServicesRepository = createStaticServicesRepository(undefined, 'en');

export async function loadServicesView(
  locale: Locale = DEFAULT_LOCALE,
): Promise<GetServicesViewResult> {
  const repository = locale === 'en' ? enServicesRepository : staticServicesRepository;
  return getServicesView(repository);
}
