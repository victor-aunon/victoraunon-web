import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite-plus';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));

const IGNORED_GENERATED_PATHS = [
  '.specify/**',
  '.superpowers/**',
  'specs/**/evidence/**',
  'specs/**/designs/**',
  'tests/design/**',
  'playwright.design.config.ts',
  '*.md',
  '**/*.md',
  'package.json',
  'package-lock.json',
  '.next/**',
  'out/**',
  'build/**',
  'dist/**',
  'coverage/**',
  'next-env.d.ts',
  'next.config.js',
  'postcss.config.js',
  '.atl/**',
  'sdd/**',
];

export default defineConfig({
  resolve: {
    alias: {
      '@': ROOT_DIR,
      app: path.resolve(ROOT_DIR, 'app'),
      components: path.resolve(ROOT_DIR, 'components'),
      contexts: path.resolve(ROOT_DIR, 'contexts'),
      hooks: path.resolve(ROOT_DIR, 'hooks'),
      lib: path.resolve(ROOT_DIR, 'lib'),
      types: path.resolve(ROOT_DIR, 'types'),
      src: path.resolve(ROOT_DIR, 'src'),
    },
  },
  lint: {
    ignorePatterns: IGNORED_GENERATED_PATHS,
    options: {
      typeAware: true,
      typeCheck: true,
    },
    rules: {
      complexity: ['error', 10],
      'max-lines-per-function': ['error', { max: 50, skipBlankLines: true, skipComments: true }],
      'max-depth': ['error', 3],
      'max-params': ['error', 4],
    },
    overrides: [
      {
        files: ['**/src/**/domain/**', '**/src/core/domain/**'],
        rules: {
          'no-restricted-imports': [
            'error',
            {
              patterns: [
                {
                  group: [
                    '**/application/**',
                    '**/infrastructure/**',
                    '**/ui/**',
                    '**/src/**/application/**',
                    '**/src/**/infrastructure/**',
                    '**/src/**/ui/**',
                  ],
                  message:
                    'Clean Architecture Violation: Domain cannot depend on Application, Infrastructure, or UI (vertical slice rule).',
                },
              ],
            },
          ],
        },
      },
      {
        files: ['**/src/**/application/**', '**/src/core/application/**'],
        rules: {
          'no-restricted-imports': [
            'error',
            {
              patterns: [
                {
                  group: [
                    '**/infrastructure/**',
                    '**/ui/**',
                    '**/src/**/infrastructure/**',
                    '**/src/**/ui/**',
                  ],
                  message:
                    'Clean Architecture Violation: Application cannot depend on Infrastructure or UI (vertical slice rule).',
                },
              ],
            },
          ],
        },
      },
      {
        files: ['**/src/**/infrastructure/**', '**/src/infrastructure/**'],
        rules: {
          'no-restricted-imports': [
            'error',
            {
              patterns: [
                {
                  group: ['**/ui/**', '**/src/**/ui/**'],
                  message:
                    'Clean Architecture Violation: Infrastructure cannot depend on UI (vertical slice rule).',
                },
              ],
            },
          ],
        },
      },
      {
        files: ['**/src/**/ui/**', '**/src/ui/**', 'app/**/*.tsx', 'components/**/*.{tsx,jsx}'],
        rules: {
          'max-lines-per-function': 'off',
          'no-restricted-imports': [
            'error',
            {
              patterns: [
                {
                  group: ['**/infrastructure/**', '**/src/**/infrastructure/**'],
                  message:
                    'Clean Architecture Violation: UI cannot directly import Infrastructure adapters (vertical slice rule).',
                },
              ],
            },
          ],
        },
      },
      {
        files: [
          '**/*.test.{ts,tsx,js,jsx}',
          '**/*.spec.{ts,tsx,js,jsx}',
          '**/__tests__/**',
          '**/tests/**',
          '**/test/**',
        ],
        rules: {
          'max-lines-per-function': 'off',
        },
      },
      {
        files: ['**/tests/design/**'],
        rules: {
          complexity: 'off',
          'max-depth': 'off',
          'max-lines-per-function': 'off',
        },
      },
      {
        files: ['components/ui/BorderGlow.jsx'],
        rules: {
          complexity: 'off',
        },
      },
    ],
  },
  fmt: {
    ignorePatterns: IGNORED_GENERATED_PATHS,
    singleQuote: true,
    semi: true,
    trailingComma: 'all',
    tabWidth: 2,
    printWidth: 100,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    exclude: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.next/**',
      '**/.specify/**',
      '**/tests/design/**',
      '**/tests/e2e/**',
      '**/e2e/**',
      '**/playwright-report/**',
      '**/test-results/**',
    ],
  },
  staged: {
    '*.{ts,tsx,js,jsx,mjs,cjs,css}': 'vp check --fix',
  },
});
