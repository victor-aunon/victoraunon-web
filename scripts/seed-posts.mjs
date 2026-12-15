#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(SCRIPT_DIR, '..');
const POSTS_DIR = path.join(ROOT_DIR, 'mdposts');
const MANIFEST_PATH = path.join(
  ROOT_DIR,
  'src',
  'features',
  'home',
  'domain',
  'seed-articles.json',
);
const SEED_PREFIX = 'seed-';

function escapeYaml(value) {
  return String(value).replace(/'/g, "''");
}

function appendOptionalScalars(lines, article) {
  const scalars = [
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

function appendStructuredMetadata(lines, article) {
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

function renderMdx(article) {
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

function cleanSeeds() {
  if (!fs.existsSync(POSTS_DIR)) {
    console.log('No mdposts/ directory found. Nothing to clean.');
    return;
  }
  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.startsWith(SEED_PREFIX) && f.endsWith('.mdx'));
  for (const filename of files) {
    fs.unlinkSync(path.join(POSTS_DIR, filename));
  }
  console.log(`Removed ${files.length} seed article(s) from mdposts/.`);
}

function runSeed(force) {
  fs.mkdirSync(POSTS_DIR, { recursive: true });
  const articles = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf-8'));
  let created = 0;
  let skipped = 0;

  for (const article of articles) {
    const targetPath = path.join(POSTS_DIR, `${article.slug}.mdx`);
    if (!force && fs.existsSync(targetPath)) {
      skipped += 1;
      continue;
    }
    fs.writeFileSync(targetPath, renderMdx(article), 'utf-8');
    created += 1;
  }

  console.log(`Seed complete: ${created} created, ${skipped} skipped in mdposts/.`);
}

const args = new Set(process.argv.slice(2));
if (args.has('--clean')) {
  cleanSeeds();
} else {
  runSeed(args.has('--force'));
}
