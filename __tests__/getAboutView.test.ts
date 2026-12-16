import { describe, expect, it } from 'vite-plus/test';
import type { AboutRepository } from 'src/features/about/application/aboutRepository';
import { getAboutView } from 'src/features/about/application/getAboutView';
import { ABOUT_PROFILE_DATA } from 'src/features/about/infrastructure/aboutProfileData';
import { StaticAboutRepository } from 'src/features/about/infrastructure/staticAboutRepository';

describe('getAboutView use case', () => {
  it('returns status ok with validated AboutViewModel from StaticAboutRepository', async () => {
    const repository = new StaticAboutRepository();
    const result = await getAboutView(repository);

    expect(result.status).toBe('ok');
    if (result.status === 'ok') {
      expect(result.data.hero.portrait.src).toBe('/images/aboutme/recorte_cuadrado_lavanda.jpg');
      expect(result.data.timeline.milestones).toHaveLength(4);
      expect(result.data.manifesto.principles).toHaveLength(4);
      expect(result.data.toolbox.shelves).toHaveLength(3);
    }
  });

  it('returns status error when repository throws', async () => {
    const failingRepository: AboutRepository = {
      getAboutProfile: async () => Promise.reject(new Error('Storage unavailable')),
    };

    const result = await getAboutView(failingRepository);
    expect(result).toEqual({ status: 'error', message: 'Storage unavailable' });
  });

  it('returns status error when repository returns invalid domain data', async () => {
    const corruptedRepository = new StaticAboutRepository({
      ...ABOUT_PROFILE_DATA,
      bridge: {
        ...ABOUT_PROFILE_DATA.bridge,
        clientsCard: {
          ...ABOUT_PROFILE_DATA.bridge.clientsCard,
          primaryAction: { label: 'Bad', href: 'javascript:void(0)', external: false },
        },
      },
    });

    const result = await getAboutView(corruptedRepository);
    expect(result.status).toBe('error');
  });
});
