import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import React from 'react';
import { afterEach, vi } from 'vite-plus/test';

afterEach(() => {
  cleanup();
});

vi.mock('server-only', () => ({}));

const createFontMock = (options?: { variable?: string }) => ({
  className: 'className',
  variable: options?.variable ?? 'variable',
  style: { fontFamily: 'fontFamily' },
});

vi.mock('next/font/google', () => {
  return new Proxy(
    {
      Open_Sans: createFontMock,
      Newsreader: createFontMock,
      Epilogue: createFontMock,
      JetBrains_Mono: createFontMock,
    },
    {
      get: (target, prop) => {
        if (prop === 'then' || typeof prop === 'symbol') {
          return Reflect.get(target, prop);
        }
        return createFontMock;
      },
    },
  );
});

vi.mock('next/image', () => ({
  __esModule: true,
  default: ({
    alt,
    fill: _fill,
    priority: _priority,
    blurDataURL: _blurDataURL,
    placeholder: _placeholder,
    sizes: _sizes,
    ...props
  }: {
    alt: string;
    fill?: boolean;
    priority?: boolean;
    blurDataURL?: string;
    placeholder?: string;
    sizes?: string;
    [key: string]: unknown;
  }) => React.createElement('img', { alt, ...props }),
}));

vi.mock('react', async () => {
  const originalReact = await vi.importActual<typeof import('react')>('react');
  return {
    ...originalReact,
    ViewTransition: ({ children }: { children?: React.ReactNode }) =>
      React.createElement(React.Fragment, null, children),
  };
});
