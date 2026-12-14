import {
  getSeedFilename,
  isSeedFilename,
  renderSeedMdx,
  SEED_ARTICLES,
  type SeedArticleDefinition,
} from '../domain/seedManifest';

export interface SeedFileSystemPort {
  ensureDir(dirPath: string): void;
  exists(filePath: string): boolean;
  writeFile(filePath: string, content: string): void;
  listFiles(dirPath: string): string[];
  removeFile(filePath: string): void;
  joinPath(dirPath: string, filename: string): string;
}

export interface SeedOptions {
  force?: boolean;
  articles?: readonly SeedArticleDefinition[];
}

export interface SeedResult {
  created: string[];
  skipped: string[];
}

export interface CleanResult {
  removed: string[];
}

export function seedEditorialPosts(
  fsPort: SeedFileSystemPort,
  targetDir: string,
  options: SeedOptions = {},
): SeedResult {
  const { force = false, articles = SEED_ARTICLES } = options;
  fsPort.ensureDir(targetDir);

  const created: string[] = [];
  const skipped: string[] = [];

  for (const article of articles) {
    const filename = getSeedFilename(article.slug);
    const filePath = fsPort.joinPath(targetDir, filename);

    if (!force && fsPort.exists(filePath)) {
      skipped.push(filename);
      continue;
    }

    fsPort.writeFile(filePath, renderSeedMdx(article));
    created.push(filename);
  }

  return { created, skipped };
}

export function cleanSeedEditorialPosts(
  fsPort: SeedFileSystemPort,
  targetDir: string,
): CleanResult {
  if (!fsPort.exists(targetDir)) {
    return { removed: [] };
  }

  const removed: string[] = [];
  for (const filename of fsPort.listFiles(targetDir)) {
    if (!isSeedFilename(filename)) continue;
    fsPort.removeFile(fsPort.joinPath(targetDir, filename));
    removed.push(filename);
  }

  return { removed };
}
