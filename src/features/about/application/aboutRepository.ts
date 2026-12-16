import type { AboutViewModel } from '../domain/aboutTypes';

export interface AboutRepository {
  getAboutProfile(): Promise<AboutViewModel>;
}
