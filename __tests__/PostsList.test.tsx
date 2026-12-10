/**
 * Tests for the refactored PostsList component.
 * After Scriptora redesign: Tailwind responsive grid, no SCSS, no JS masonry.
 *
 * Strict TDD — approval tests written before refactoring.
 */
import { render, screen } from '@testing-library/react';
import type { PostMetadata } from 'types/Post';
import { describe, expect, it, vi } from 'vite-plus/test';

// Mock Next.js navigation hooks
vi.mock('next/navigation', () => ({
  useSearchParams: vi.fn(() => ({
    get: vi.fn(() => null), // no tag filter by default
  })),
  usePathname: vi.fn(() => '/'),
}));

// Mock QueryContext — factory must not reference out-of-scope variables
vi.mock('contexts/QueryContext', async () => {
  const { createContext } = await import('react');
  return {
    QueryContext: createContext({
      query: '',
      setQuery: vi.fn(),
    }),
  };
});

// Mock child card components to isolate PostsList logic
vi.mock('components/Posts/PostCard', () => ({
  PostCard: ({ postInfo }: { postInfo: { title: string } }) => (
    <li data-testid="post-card">{postInfo.title}</li>
  ),
  PostCardSimple: ({ title }: { title: string }) => <li data-testid="post-card-simple">{title}</li>,
}));

import PostsList from 'components/Posts/PostsList';

const mockPosts: PostMetadata[] = [
  {
    slug: 'post-1',
    title: 'Post One',
    author: 'Author',
    excerpt: 'First excerpt',
    description: 'Desc',
    date: '2024-01-01',
    tags: ['react'],
    readTime: 3,
  },
  {
    slug: 'post-2',
    title: 'Post Two',
    author: 'Author',
    excerpt: 'Second excerpt',
    description: 'Desc',
    date: '2024-01-02',
    tags: ['css'],
    readTime: 5,
  },
];

describe('PostsList', () => {
  it('renders a PostCard for each post on the home page (/)', () => {
    render(<PostsList allPosts={mockPosts} />);
    const cards = screen.getAllByTestId('post-card');
    expect(cards).toHaveLength(2);
  });

  it('renders all post titles', () => {
    render(<PostsList allPosts={mockPosts} />);
    expect(screen.getByText('Post One')).toBeInTheDocument();
    expect(screen.getByText('Post Two')).toBeInTheDocument();
  });

  it('renders the no-results message when no posts match', () => {
    render(<PostsList allPosts={[]} />);
    expect(screen.getByText('No hay posts que coincidan con tu búsqueda 🫂')).toBeInTheDocument();
  });
});
