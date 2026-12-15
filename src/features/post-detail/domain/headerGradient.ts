export interface HeaderGradientSpec {
  paletteName: string;
  backgroundImage: string;
}

interface AtmosphericPalette {
  name: string;
  primaryGlow: string;
  secondaryGlow: string;
  tintBase: string;
}

const ATMOSPHERIC_PALETTES: readonly AtmosphericPalette[] = [
  {
    name: 'ochre-ember',
    primaryGlow: 'rgba(226, 177, 112, 0.34)',
    secondaryGlow: 'rgba(180, 92, 58, 0.28)',
    tintBase: 'rgba(46, 30, 18, 0.72)',
  },
  {
    name: 'emerald-sage',
    primaryGlow: 'rgba(134, 186, 146, 0.32)',
    secondaryGlow: 'rgba(42, 118, 108, 0.28)',
    tintBase: 'rgba(18, 38, 34, 0.75)',
  },
  {
    name: 'cobalt-dusk',
    primaryGlow: 'rgba(98, 138, 224, 0.34)',
    secondaryGlow: 'rgba(122, 86, 198, 0.28)',
    tintBase: 'rgba(20, 26, 48, 0.78)',
  },
  {
    name: 'plum-terracotta',
    primaryGlow: 'rgba(196, 108, 152, 0.32)',
    secondaryGlow: 'rgba(218, 146, 98, 0.26)',
    tintBase: 'rgba(42, 20, 34, 0.75)',
  },
  {
    name: 'petrol-amber',
    primaryGlow: 'rgba(64, 168, 178, 0.32)',
    secondaryGlow: 'rgba(226, 177, 112, 0.24)',
    tintBase: 'rgba(16, 36, 42, 0.78)',
  },
  {
    name: 'crimson-copper',
    primaryGlow: 'rgba(206, 94, 94, 0.32)',
    secondaryGlow: 'rgba(196, 138, 76, 0.26)',
    tintBase: 'rgba(44, 20, 22, 0.76)',
  },
  {
    name: 'violet-cyan',
    primaryGlow: 'rgba(156, 114, 226, 0.34)',
    secondaryGlow: 'rgba(72, 174, 204, 0.26)',
    tintBase: 'rgba(28, 22, 46, 0.78)',
  },
  {
    name: 'olive-gold',
    primaryGlow: 'rgba(176, 190, 122, 0.32)',
    secondaryGlow: 'rgba(218, 166, 86, 0.26)',
    tintBase: 'rgba(34, 38, 20, 0.76)',
  },
];

function hashSlug(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function generateHeaderGradient(slug: string): HeaderGradientSpec {
  const hash = hashSlug(slug || 'atelier-default');
  const palette = ATMOSPHERIC_PALETTES[hash % ATMOSPHERIC_PALETTES.length];
  const angle = 115 + ((hash >>> 4) % 130);
  const x1 = 15 + ((hash >>> 8) % 35);
  const y1 = 10 + ((hash >>> 12) % 35);
  const x2 = 55 + ((hash >>> 16) % 35);
  const y2 = 15 + ((hash >>> 20) % 45);

  const backgroundImage = [
    'linear-gradient(180deg, rgba(17, 19, 23, 0.12) 0%, rgba(17, 19, 23, 0.55) 68%, #111317 100%)',
    `radial-gradient(ellipse 62% 72% at ${x1}% ${y1}%, ${palette.primaryGlow} 0%, transparent 70%)`,
    `radial-gradient(ellipse 56% 68% at ${x2}% ${y2}%, ${palette.secondaryGlow} 0%, transparent 72%)`,
    `linear-gradient(${angle}deg, ${palette.tintBase} 0%, #111317 85%)`,
  ].join(', ');

  return {
    paletteName: palette.name,
    backgroundImage,
  };
}
