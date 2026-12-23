import { describe, expect, it } from 'vite-plus/test';
import { getServicesView } from 'src/features/services/application/getServicesView';
import { createStaticServicesRepository } from 'src/features/services/infrastructure/staticServicesRepository';

describe('staticServicesRepository', () => {
  it('defaults booking URL to /contacto when override is empty', async () => {
    const repo = createStaticServicesRepository('');
    const result = await getServicesView(repo);
    expect(result.status).toBe('ok');
    if (result.status === 'ok') {
      expect(result.data.contactProfile.bookingUrl).toBe('/contacto');
      expect(result.data.contactProfile.bookingIsExternal).toBe(false);
    }
  });

  it('accepts a valid https:// external booking URL override', async () => {
    const repo = createStaticServicesRepository('https://cal.com/victoraunon/20min');
    const result = await getServicesView(repo);
    expect(result.status).toBe('ok');
    if (result.status === 'ok') {
      expect(result.data.contactProfile.bookingUrl).toBe('https://cal.com/victoraunon/20min');
      expect(result.data.contactProfile.bookingIsExternal).toBe(true);
    }
  });

  it('falls back safely to /contacto when override has an unsafe scheme', async () => {
    const repo = createStaticServicesRepository('javascript:alert(1)');
    const result = await getServicesView(repo);
    expect(result.status).toBe('ok');
    if (result.status === 'ok') {
      expect(result.data.contactProfile.bookingUrl).toBe('/contacto');
      expect(result.data.contactProfile.bookingIsExternal).toBe(false);
    }
  });
});
