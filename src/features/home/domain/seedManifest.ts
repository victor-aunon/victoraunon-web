import type { EditorialCategory } from './editorialCategory';
import rawSeedArticles from './seed-articles.json';

export const SEED_FILE_PREFIX = 'seed-';

export interface SeedArchitectureStage {
  step: string;
  label: string;
  detail: string;
  metric: string;
}

export interface SeedArchitectureDiagram {
  title: string;
  version?: string;
  caption?: string;
  stages: readonly SeedArchitectureStage[];
}

export interface SeedRepositoryMetadata {
  name: string;
  url: string;
  branch?: string;
}

export interface SeedArticleDefinition {
  slug: string;
  title: string;
  titleEmphasis?: string;
  notebookNumber?: string;
  date: string;
  author: string;
  authorRole?: string;
  authorAvatar?: string;
  excerpt: string;
  category: EditorialCategory;
  tags: readonly string[];
  status?: string;
  repository?: SeedRepositoryMetadata;
  architectureDiagram?: SeedArchitectureDiagram;
  body: string;
}

export const SEED_ARTICLES: readonly SeedArticleDefinition[] =
  rawSeedArticles as SeedArticleDefinition[];

function escapeYaml(value: string): string {
  return value.replace(/'/g, "''");
}

function appendOptionalScalars(lines: string[], article: SeedArticleDefinition): void {
  const scalars: readonly [string, string | undefined][] = [
    ['titleEmphasis', article.titleEmphasis],
    ['notebookNumber', article.notebookNumber],
    ['authorRole', article.authorRole],
    ['authorAvatar', article.authorAvatar],
    ['status', article.status],
  ];
  for (const [key, value] of scalars) {
    if (value) lines.push(`${key}: '${escapeYaml(value)}'`);
  }
}

function appendStructuredMetadata(lines: string[], article: SeedArticleDefinition): void {
  if (article.repository) {
    lines.push('repository:');
    lines.push(`  name: '${escapeYaml(article.repository.name)}'`);
    lines.push(`  url: '${escapeYaml(article.repository.url)}'`);
    if (article.repository.branch) {
      lines.push(`  branch: '${escapeYaml(article.repository.branch)}'`);
    }
  }
  if (article.architectureDiagram) {
    const diagram = article.architectureDiagram;
    lines.push('architectureDiagram:');
    lines.push(`  title: '${escapeYaml(diagram.title)}'`);
    if (diagram.version) lines.push(`  version: '${escapeYaml(diagram.version)}'`);
    if (diagram.caption) lines.push(`  caption: '${escapeYaml(diagram.caption)}'`);
    lines.push('  stages:');
    for (const stage of diagram.stages) {
      lines.push(`    - step: '${escapeYaml(stage.step)}'`);
      lines.push(`      label: '${escapeYaml(stage.label)}'`);
      lines.push(`      detail: '${escapeYaml(stage.detail)}'`);
      lines.push(`      metric: '${escapeYaml(stage.metric)}'`);
    }
  }
}

export function getSeedFilename(slug: string): string {
  return `${slug}.mdx`;
}

export function isSeedFilename(filename: string): boolean {
  return filename.startsWith(SEED_FILE_PREFIX) && filename.endsWith('.mdx');
}

export function renderSeedMdx(article: SeedArticleDefinition): string {
  const tagsYaml = article.tags.map((tag) => `'${escapeYaml(tag)}'`).join(', ');
  const lines = [
    '---',
    `title: '${escapeYaml(article.title)}'`,
    `date: '${article.date}'`,
    `excerpt: '${escapeYaml(article.excerpt)}'`,
    `slug: '${article.slug}'`,
    `category: '${article.category}'`,
    `tags: [${tagsYaml}]`,
    `author: '${escapeYaml(article.author)}'`,
  ];

  appendOptionalScalars(lines, article);
  appendStructuredMetadata(lines, article);
  lines.push('---', '', article.body, '');
  return lines.join('\n');
}
