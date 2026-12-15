import type { TocEntry } from './postDetailTypes';

const CODE_FENCE_PATTERN = /^(?:```|~~~)/;
const H2_HEADING_PATTERN = /^##\s+(.+?)\s*#*\s*$/;

function stripMarkdownFormatting(text: string): string {
  return text
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .trim();
}

export function slugifyHeading(rawText: string): string {
  return stripMarkdownFormatting(rawText)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

function cleanDisplayTitle(rawText: string): string {
  return stripMarkdownFormatting(rawText)
    .replace(/^\d+\.\s+/, '')
    .trim();
}

function resolveUniqueSlug(baseSlug: string, seen: Map<string, number>): string {
  const count = seen.get(baseSlug) ?? 0;
  seen.set(baseSlug, count + 1);
  return count === 0 ? baseSlug : `${baseSlug}-${count}`;
}

export function extractTableOfContents(rawMarkdown: string): readonly TocEntry[] {
  const lines = rawMarkdown.split(/\r?\n/);
  const entries: TocEntry[] = [];
  const seenSlugs = new Map<string, number>();
  let inCodeBlock = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (CODE_FENCE_PATTERN.test(trimmed)) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = H2_HEADING_PATTERN.exec(trimmed);
    if (!match) continue;

    const rawHeading = match[1];
    const baseSlug = slugifyHeading(rawHeading);
    if (!baseSlug) continue;

    entries.push({
      index: String(entries.length + 1).padStart(2, '0'),
      title: cleanDisplayTitle(rawHeading),
      anchorId: resolveUniqueSlug(baseSlug, seenSlugs),
    });
  }

  return entries;
}
