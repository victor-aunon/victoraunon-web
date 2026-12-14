import type { EditorialCategory } from './editorialCategory';
import rawSeedArticles from './seed-articles.json';

export const SEED_FILE_PREFIX = 'seed-';

export interface SeedArticleDefinition {
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  category: EditorialCategory;
  tags: readonly string[];
  status?: string;
  body: string;
}

export const SEED_ARTICLES: readonly SeedArticleDefinition[] =
  rawSeedArticles as SeedArticleDefinition[];

function escapeYamlSingleQuoted(value: string): string {
  return value.replace(/'/g, "''");
}

export function getSeedFilename(slug: string): string {
  return `${slug}.mdx`;
}

export function isSeedFilename(filename: string): boolean {
  return filename.startsWith(SEED_FILE_PREFIX) && filename.endsWith('.mdx');
}

export function renderSeedMdx(article: SeedArticleDefinition): string {
  const tagsYaml = article.tags.map((tag) => `'${escapeYamlSingleQuoted(tag)}'`).join(', ');
  const lines = [
    '---',
    `title: '${escapeYamlSingleQuoted(article.title)}'`,
    `date: '${article.date}'`,
    `excerpt: '${escapeYamlSingleQuoted(article.excerpt)}'`,
    `slug: '${article.slug}'`,
    `category: '${article.category}'`,
    `tags: [${tagsYaml}]`,
    `author: '${escapeYamlSingleQuoted(article.author)}'`,
  ];

  if (article.status) {
    lines.push(`status: '${escapeYamlSingleQuoted(article.status)}'`);
  }

  lines.push('---', '', article.body, '');
  return lines.join('\n');
}
