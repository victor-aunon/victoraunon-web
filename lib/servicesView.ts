import { getServicesView } from 'src/features/services/application/getServicesView';
import type { GetServicesViewResult } from 'src/features/services/application/servicesRepository';
import { staticServicesRepository } from 'src/features/services/infrastructure/staticServicesRepository';

export async function loadServicesView(): Promise<GetServicesViewResult> {
  return getServicesView(staticServicesRepository);
}
