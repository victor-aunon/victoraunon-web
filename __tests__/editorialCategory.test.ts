import { describe, expect, it } from 'vite-plus/test';
import {
  formatEditorialDate,
  getVisibleSections,
  groupArticlesByCategory,
  resolveEditorialCategory,
  type EditorialPostInput,
} from 'src/features/home/domain/editorialCategory';

describe('editorialCategory domain logic', () => {
  it('respects explicit category when valid', () => {
    expect(resolveEditorialCategory('proyectos', ['react'])).toBe('proyectos');
    expect(resolveEditorialCategory('opinion', ['javascript'])).toBe('opinion');
    expect(resolveEditorialCategory('tutoriales', ['rust'])).toBe('tutoriales');
  });

  it('infers category deterministically from tags when explicit category is missing', () => {
    expect(resolveEditorialCategory(undefined, ['Rust', 'SQLite'])).toBe('proyectos');
    expect(resolveEditorialCategory(undefined, ['Diseño de Interfaz'])).toBe('opinion');
    expect(resolveEditorialCategory(undefined, ['React', 'TypeScript'])).toBe('tutoriales');
  });

  it('formats ISO dates into Spanish month and year', () => {
    expect(formatEditorialDate('2024-10-15')).toBe('Octubre 2024');
    expect(formatEditorialDate('2025-01-10')).toBe('Enero 2025');
    expect(formatEditorialDate('invalid')).toBe('invalid');
  });

  it('groups articles cleanly into the three editorial sections', () => {
    const posts: EditorialPostInput[] = [
      {
        slug: 'tut-1',
        title: 'Tutorial 1',
        author: 'Víctor Auñón',
        excerpt: 'Excerpt',
        description: '',
        date: '2024-10-01',
        tags: ['JavaScript', 'Canvas'],
        readTime: 10,
        category: 'tutoriales',
      },
      {
        slug: 'proj-1',
        title: 'Project 1',
        author: 'Víctor Auñón',
        excerpt: 'Excerpt',
        description: '',
        date: '2024-11-01',
        tags: ['Rust', 'SQLite'],
        readTime: 8,
        category: 'proyectos',
      },
      {
        slug: 'op-1',
        title: 'Opinion 1',
        author: 'Víctor Auñón',
        excerpt: 'Excerpt',
        description: '',
        date: '2024-12-01',
        tags: ['Cultura Maker'],
        readTime: 5,
        category: 'opinion',
      },
    ];

    const grouped = groupArticlesByCategory(posts);
    expect(grouped.tutoriales).toHaveLength(1);
    expect(grouped.proyectos).toHaveLength(1);
    expect(grouped.opinion).toHaveLength(1);
    expect(grouped.tutoriales[0].topicLabel).toBe('JavaScript / Canvas');
    expect(grouped.tutoriales[0].formattedDate).toBe('Octubre 2024');
  });

  it('filters visible sections by active filter', () => {
    expect(getVisibleSections('all')).toHaveLength(3);
    expect(getVisibleSections('proyectos')).toHaveLength(1);
    expect(getVisibleSections('proyectos')[0].id).toBe('proyectos');
  });
});
