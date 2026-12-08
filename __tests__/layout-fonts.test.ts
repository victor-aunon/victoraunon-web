import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vite-plus/test';
import * as fontsModule from '../app/fonts';
import { openSans } from '../app/fonts';

const TEST_DIR = path.dirname(fileURLToPath(import.meta.url));
const GLOBALS_CSS_PATH = path.join(TEST_DIR, '..', 'app', 'globals.css');

describe('layout — font variable injection', () => {
  it('openSans.variable is truthy (layout can safely inject it into className)', () => {
    expect(openSans.variable).toBeTruthy();
  });

  it('openSans.variable is a string (body className must be a string)', () => {
    expect(typeof openSans.variable).toBe('string');
  });

  it('layout does not import spaceGrotesk (old font removed)', () => {
    expect('spaceGrotesk' in fontsModule).toBe(false);
    expect(fontsModule.openSans).toBeDefined();
  });
});

describe('globals.css — body font-family declaration', () => {
  it('globals.css body selector explicitly declares font-family: var(--font-sans)', () => {
    const css = fs.readFileSync(GLOBALS_CSS_PATH, 'utf-8');
    const bodyBlockMatch = css.match(/body\s*\{([^}]*)\}/);
    expect(bodyBlockMatch).not.toBeNull();

    const bodyBlock = bodyBlockMatch?.[1] ?? '';
    expect(bodyBlock).toContain('font-family: var(--font-sans)');
  });

  it('globals.css @theme defines --font-sans pointing to --font-open-sans', () => {
    const css = fs.readFileSync(GLOBALS_CSS_PATH, 'utf-8');
    expect(css).toContain('--font-sans');
    expect(css).toContain('--font-open-sans');
  });
});
