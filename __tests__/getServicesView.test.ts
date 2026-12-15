import { describe, expect, it } from 'vite-plus/test';
import { getServicesView } from 'src/features/services/application/getServicesView';
import type { ServicesRepository } from 'src/features/services/application/servicesRepository';
import { SERVICES_CATALOG_BASE } from 'src/features/services/infrastructure/servicesCatalogData';

describe('getServicesView use case', () => {
  it('returns validated data when repository succeeds', async () => {
    const repo: ServicesRepository = {
      async readCatalog() {
        return { status: 'ok', rawCatalog: SERVICES_CATALOG_BASE };
      },
    };

    const result = await getServicesView(repo);
    expect(result.status).toBe('ok');
    if (result.status === 'ok') {
      expect(result.data.contactProfile.email).toBe('hola@victoraunon.com');
    }
  });

  it('returns storage_error when repository reports storage failure', async () => {
    const repo: ServicesRepository = {
      async readCatalog() {
        return { status: 'storage_error', reason: 'disk timeout' };
      },
    };

    const result = await getServicesView(repo);
    expect(result).toEqual({ status: 'error', code: 'storage_error' });
  });

  it('returns storage_error when repository throws unexpectedly', async () => {
    const repo: ServicesRepository = {
      async readCatalog() {
        throw new Error('Unexpected I/O error');
      },
    };

    const result = await getServicesView(repo);
    expect(result).toEqual({ status: 'error', code: 'storage_error' });
  });

  it('returns validation_error when catalog violates domain invariants', async () => {
    const repo: ServicesRepository = {
      async readCatalog() {
        return {
          status: 'ok',
          rawCatalog: {
            ...SERVICES_CATALOG_BASE,
            faqs: SERVICES_CATALOG_BASE.faqs.slice(0, 2),
          },
        };
      },
    };

    const result = await getServicesView(repo);
    expect(result).toEqual({ status: 'error', code: 'validation_error' });
  });
});
