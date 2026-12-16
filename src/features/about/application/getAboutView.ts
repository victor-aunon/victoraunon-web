import type { AboutViewResult } from '../domain/aboutTypes';
import { validateAboutViewModel } from '../domain/aboutValidation';
import type { AboutRepository } from './aboutRepository';

const FALLBACK_ERROR_MESSAGE =
  'No se ha podido cargar la información de la vista Sobre mí en este momento.';

export async function getAboutView(repository: AboutRepository): Promise<AboutViewResult> {
  try {
    const rawProfile = await repository.getAboutProfile();
    const validated = validateAboutViewModel(rawProfile);
    return { status: 'ok', data: validated };
  } catch (error) {
    const message =
      error instanceof Error && error.message.trim().length > 0
        ? error.message
        : FALLBACK_ERROR_MESSAGE;
    return { status: 'error', message };
  }
}
