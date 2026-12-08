/**
 * Tests for the refactored SearchBar component.
 * After Scriptora redesign: uses shadcn Input + lucide-react Search icon.
 * No SCSS imports.
 *
 * Strict TDD — approval tests written before refactoring.
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';

// Mock Next.js navigation hooks
vi.mock('next/navigation', () => ({
  usePathname: vi.fn(() => '/posts'),
  useRouter: vi.fn(() => ({ push: vi.fn() })),
}));

// Mock QueryContext — factory must not reference out-of-scope variables (hoisting)
vi.mock('contexts/QueryContext', async () => {
  const { createContext } = await import('react');
  return {
    QueryContext: createContext({
      query: '',
      setQuery: vi.fn(),
    }),
  };
});

const mockSetQuery = vi.fn();

import SearchBar from 'components/SearchBar/SearchBar';

describe('SearchBar', () => {
  beforeEach(() => {
    mockSetQuery.mockClear();
  });

  it('renders a search input element', () => {
    render(<SearchBar parent="main" />);
    const input = screen.getByPlaceholderText('Buscar posts');
    expect(input).toBeInTheDocument();
  });

  it('updates the search value when user types', async () => {
    render(<SearchBar parent="main" />);
    const input = screen.getByPlaceholderText('Buscar posts');
    await userEvent.type(input, 'react');
    expect(input).toHaveValue('react');
  });
});
