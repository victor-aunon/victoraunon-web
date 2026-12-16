import type { AboutRepository } from '../application/aboutRepository';
import type { AboutViewModel } from '../domain/aboutTypes';
import { ABOUT_PROFILE_DATA } from './aboutProfileData';

export class StaticAboutRepository implements AboutRepository {
  private readonly profile: AboutViewModel;

  constructor(profile: AboutViewModel = ABOUT_PROFILE_DATA) {
    this.profile = profile;
  }

  async getAboutProfile(): Promise<AboutViewModel> {
    return Promise.resolve(this.profile);
  }
}
