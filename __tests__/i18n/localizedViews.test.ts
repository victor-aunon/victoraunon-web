import { describe, expect, it } from 'vite-plus/test';
import { getAboutPageMetadata, loadAboutView } from 'lib/aboutView';
import { loadProjectsView } from 'lib/projectsView';
import { loadServicesView } from 'lib/servicesView';

describe('localized editorial view loaders', () => {
  it('loads validated ES and EN projects catalogs', async () => {
    const es = await loadProjectsView('es');
    const en = await loadProjectsView('en');

    expect(es.status).toBe('ok');
    expect(en.status).toBe('ok');
    if (es.status === 'ok' && en.status === 'ok') {
      expect(es.data.headlineEmphasis).toBe('propósito y paciencia');
      expect(en.data.headlineEmphasis).toBe('purpose and patience');
      expect(en.data.collaborationBridge.primaryCta.href).toBe('/en/services');
    }
  });

  it('loads validated ES and EN services catalogs', async () => {
    const es = await loadServicesView('es');
    const en = await loadServicesView('en');

    expect(es.status).toBe('ok');
    expect(en.status).toBe('ok');
    if (es.status === 'ok' && en.status === 'ok') {
      expect(es.data.headlineEmphasis).toBe('importan');
      expect(en.data.headlineEmphasis).toBe('matter');
      expect(en.data.modalities.length).toBe(es.data.modalities.length);
    }
  });

  it('loads validated ES and EN about profiles and metadata', async () => {
    const es = await loadAboutView('es');
    const en = await loadAboutView('en');
    const enMeta = getAboutPageMetadata('en');

    expect(es.status).toBe('ok');
    expect(en.status).toBe('ok');
    if (es.status === 'ok' && en.status === 'ok') {
      expect(es.data.manifesto.title).toBe('El Manifiesto del Taller');
      expect(en.data.manifesto.title).toBe('The Workshop Manifesto');
    }
    expect(enMeta.alternates?.canonical).toBe('https://victoraunon.com/en/about');
  });
});
