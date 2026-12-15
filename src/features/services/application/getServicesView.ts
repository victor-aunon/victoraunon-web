import { ServicesDomainError } from '../domain/servicesTypes';
import { validateServicesViewModel } from '../domain/servicesValidation';
import type { GetServicesViewResult, ServicesRepository } from './servicesRepository';

export async function getServicesView(
  repository: ServicesRepository,
): Promise<GetServicesViewResult> {
  let readResult;
  try {
    readResult = await repository.readCatalog();
  } catch {
    return { status: 'error', code: 'storage_error' };
  }

  if (readResult.status === 'storage_error') {
    return { status: 'error', code: 'storage_error' };
  }

  try {
    const validated = validateServicesViewModel(readResult.rawCatalog);
    return { status: 'ok', data: validated };
  } catch (error) {
    if (error instanceof ServicesDomainError) {
      return { status: 'error', code: 'validation_error' };
    }
    return { status: 'error', code: 'storage_error' };
  }
}
