import fs from 'node:fs';
import path from 'node:path';
import type { SeedFileSystemPort } from '../application/seedEditorialPosts';

export function createNodeSeedFileSystem(): SeedFileSystemPort {
  return {
    ensureDir(dirPath: string): void {
      fs.mkdirSync(dirPath, { recursive: true });
    },
    exists(filePath: string): boolean {
      return fs.existsSync(filePath);
    },
    writeFile(filePath: string, content: string): void {
      fs.writeFileSync(filePath, content, 'utf-8');
    },
    listFiles(dirPath: string): string[] {
      return fs.readdirSync(dirPath);
    },
    removeFile(filePath: string): void {
      fs.unlinkSync(filePath);
    },
    joinPath(dirPath: string, filename: string): string {
      return path.join(dirPath, filename);
    },
  };
}
