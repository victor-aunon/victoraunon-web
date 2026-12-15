import type { EditorialPostDetail, RawPostMetadata } from '../domain/postDetailTypes';

export interface RawPostRecord<TContent = unknown> {
  slug: string;
  rawBody: string;
  content: TContent;
  metadata: RawPostMetadata;
}

export type RepositoryReadResult<TContent = unknown> =
  | { kind: 'found'; record: RawPostRecord<TContent> }
  | { kind: 'not_found' }
  | { kind: 'error'; reason: string };

export interface PostDetailRepository<TContent = unknown> {
  findBySlug(slug: string): Promise<RepositoryReadResult<TContent>>;
  listAllSummaries(): Promise<readonly RawPostMetadata[]>;
}

export type GetPostDetailResult<TContent = unknown> =
  | { status: 'ok'; detail: EditorialPostDetail; content: TContent }
  | { status: 'not_found'; slug: string }
  | { status: 'storage_error'; slug: string; message: string };
