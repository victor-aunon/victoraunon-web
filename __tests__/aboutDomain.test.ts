import { describe, expect, it } from 'vite-plus/test';
import {
  isLocalRepositoryPortraitSrc,
  isSafeActionHref,
  validateAboutViewModel,
} from 'src/features/about/domain/aboutValidation';
import { ABOUT_PROFILE_DATA } from 'src/features/about/infrastructure/aboutProfileData';

function collectAllStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(collectAllStrings);
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(collectAllStrings);
  }
  return [];
}

describe('aboutDomain validation', () => {
  it('accepts the verified static ABOUT_PROFILE_DATA catalog', () => {
    expect(validateAboutViewModel(ABOUT_PROFILE_DATA)).toEqual(ABOUT_PROFILE_DATA);
  });

  it('uses the local repository portrait and rejects external Stitch URLs', () => {
    expect(isLocalRepositoryPortraitSrc('/images/aboutme/recorte_cuadrado_lavanda.jpg')).toBe(true);
    expect(isLocalRepositoryPortraitSrc('https://lh3.googleusercontent.com/stitch-image')).toBe(
      false,
    );
    expect(isLocalRepositoryPortraitSrc('/images/../etc/passwd')).toBe(false);

    const invalid = {
      ...ABOUT_PROFILE_DATA,
      hero: {
        ...ABOUT_PROFILE_DATA.hero,
        portrait: {
          ...ABOUT_PROFILE_DATA.hero.portrait,
          src: 'https://lh3.googleusercontent.com/stitch-portrait',
        },
      },
    };
    expect(() => validateAboutViewModel(invalid)).toThrow(/local \/images\//i);
  });

  it('rejects unsafe URL schemes and protocol-relative links', () => {
    expect(isSafeActionHref('/services', false)).toBe(true);
    expect(isSafeActionHref('https://github.com/victor-aunon', true)).toBe(true);
    expect(isSafeActionHref('javascript:alert(1)', true)).toBe(false);
    expect(isSafeActionHref('http://insecure.example', true)).toBe(false);
    expect(isSafeActionHref('//evil.example', false)).toBe(false);
    expect(isSafeActionHref('#', false)).toBe(false);
  });

  it('rejects invalid section cardinality', () => {
    const tooFewPrinciples = {
      ...ABOUT_PROFILE_DATA,
      manifesto: {
        ...ABOUT_PROFILE_DATA.manifesto,
        principles: ABOUT_PROFILE_DATA.manifesto.principles.slice(0, 2),
      },
    };
    expect(() => validateAboutViewModel(tooFewPrinciples)).toThrow(/exactly 4 principles/i);
  });

  it('enforces my-voice copy invariants (no exclamation marks, no Lorem ipsum, no rhetorical questions)', () => {
    const copyStrings = collectAllStrings(ABOUT_PROFILE_DATA).filter(
      (entry) => !entry.startsWith('https://') && !entry.startsWith('/'),
    );
    for (const text of copyStrings) {
      expect(text).not.toContain('!');
      expect(text).not.toContain('?');
      expect(text.toLowerCase()).not.toContain('lorem ipsum');
    }
  });
});
