import { describe, expect, it } from 'vite-plus/test';
import * as fontsModule from '../app/fonts';
import { openSans } from '../app/fonts';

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
