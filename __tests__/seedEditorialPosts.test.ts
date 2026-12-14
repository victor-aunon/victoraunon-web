import { describe, expect, it } from 'vite-plus/test';
import {
  cleanSeedEditorialPosts,
  seedEditorialPosts,
  type SeedFileSystemPort,
} from 'src/features/home/application/seedEditorialPosts';
import { SEED_ARTICLES } from 'src/features/home/domain/seedManifest';

function createInMemoryFs(initialFiles: Record<string, string> = {}): {
  port: SeedFileSystemPort;
  files: Map<string, string>;
} {
  const files = new Map<string, string>(Object.entries(initialFiles));
  const port: SeedFileSystemPort = {
    ensureDir: () => {},
    exists: (filePath) => files.has(filePath) || filePath === '/mdposts',
    writeFile: (filePath, content) => {
      files.set(filePath, content);
    },
    listFiles: (dirPath) =>
      Array.from(files.keys())
        .filter((key) => key.startsWith(`${dirPath}/`))
        .map((key) => key.slice(dirPath.length + 1)),
    removeFile: (filePath) => {
      files.delete(filePath);
    },
    joinPath: (dirPath, filename) => `${dirPath}/${filename}`,
  };
  return { port, files };
}

describe('seedEditorialPosts use case', () => {
  it('generates 6 categorized seed articles covering all 3 editorial categories', () => {
    const { port, files } = createInMemoryFs();
    const result = seedEditorialPosts(port, '/mdposts');

    expect(result.created).toHaveLength(SEED_ARTICLES.length);
    expect(result.created.length).toBeGreaterThanOrEqual(6);
    expect(result.skipped).toHaveLength(0);
    expect(files.size).toBe(SEED_ARTICLES.length);

    const tutorialContent = files.get('/mdposts/seed-pipeline-render-canvas.mdx') ?? '';
    expect(tutorialContent).toContain("category: 'tutoriales'");
  });

  it('is idempotent on re-run without force and overwrites when force is true', () => {
    const { port } = createInMemoryFs();
    seedEditorialPosts(port, '/mdposts');

    const secondRun = seedEditorialPosts(port, '/mdposts');
    expect(secondRun.created).toHaveLength(0);
    expect(secondRun.skipped).toHaveLength(SEED_ARTICLES.length);

    const forcedRun = seedEditorialPosts(port, '/mdposts', { force: true });
    expect(forcedRun.created).toHaveLength(SEED_ARTICLES.length);
  });

  it('cleans only seed-*.mdx files while preserving non-seed articles', () => {
    const { port, files } = createInMemoryFs({
      '/mdposts/custom-post.mdx': '# Keep me',
    });

    seedEditorialPosts(port, '/mdposts');
    const cleanResult = cleanSeedEditorialPosts(port, '/mdposts');

    expect(cleanResult.removed).toHaveLength(SEED_ARTICLES.length);
    expect(files.has('/mdposts/custom-post.mdx')).toBe(true);
    expect(files.size).toBe(1);
  });
});
