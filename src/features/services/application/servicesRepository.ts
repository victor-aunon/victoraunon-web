import type { ServicesViewModel } from '../domain/servicesTypes';

export type ServicesRepositoryReadResult =
  | { readonly status: 'ok'; readonly rawCatalog: ServicesViewModel }
  | { readonly status: 'storage_error'; readonly reason: string };

export interface ServicesRepository {
  readCatalog(): Promise<ServicesRepositoryReadResult>;
}

export type GetServicesViewResult =
  | { readonly status: 'ok'; readonly data: ServicesViewModel }
  | { readonly status: 'error'; readonly code: 'storage_error' | 'validation_error' };
