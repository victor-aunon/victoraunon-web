import { describe, expect, it } from 'vite-plus/test';
import { openSans } from '../app/fonts';

describe('fonts — Open Sans configuration', () => {
  it('exports openSans as a defined object (not undefined)', () => {
    expect(openSans).toBeDefined();
    expect(typeof openSans).toBe('object');
  });

  it('openSans has a variable property (used to inject CSS var into body)', () => {
    expect(openSans).toHaveProperty('variable');
  });

  it('openSans has a className property (used for direct class application)', () => {
    expect(openSans).toHaveProperty('className');
  });
});
