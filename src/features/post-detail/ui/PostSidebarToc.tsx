import { ArrowUpRight, GitBranch, ListOrdered } from 'lucide-react';
import type { JSX } from 'react';
import type { RepositoryReference, TocEntry } from '../domain/postDetailTypes';

interface PostSidebarTocProps {
  entries: readonly TocEntry[];
  repository?: RepositoryReference;
}

export default function PostSidebarToc({
  entries,
  repository,
}: PostSidebarTocProps): JSX.Element | null {
  if (entries.length === 0 && !repository) {
    return null;
  }

  return (
    <aside aria-label="Sumario y recursos del ensayo" className="lg:sticky lg:top-28 self-start">
      {entries.length > 0 ? (
        <nav
          aria-label="Sumario del Ensayo"
          className="rounded-2xl bg-surface-container-low border border-outline-variant/35 p-5 mb-5"
        >
          <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-outline-variant/25">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-on-surface">
              <ListOrdered className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              <span>Sumario del Ensayo</span>
            </span>
            <span className="font-mono text-xs text-outline">{entries.length}</span>
          </div>

          <ol className="space-y-2">
            {entries.map((entry) => (
              <li key={entry.anchorId}>
                <a
                  href={`#${entry.anchorId}`}
                  className="group flex items-baseline gap-3 py-1.5 px-2 rounded-lg text-sm text-on-surface-variant hover:text-primary hover:bg-surface-container-high/60 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span className="font-mono text-xs text-outline group-hover:text-primary shrink-0">
                    {entry.index}
                  </span>
                  <span className="font-sans leading-snug">{entry.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      ) : null}

      {repository ? (
        <div className="rounded-2xl bg-surface-container-low border border-outline-variant/35 p-5">
          <p className="font-mono text-xs uppercase tracking-widest text-outline mb-3">
            REPOSITORIO DEL PATRÓN
          </p>
          <div className="flex items-center gap-2 text-on-surface font-mono text-xs mb-3 break-all">
            <GitBranch className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
            <span>{repository.name}</span>
          </div>
          {repository.branch ? (
            <p className="font-mono text-xs text-outline mb-4">Rama: {repository.branch}</p>
          ) : null}
          <a
            href={repository.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-between gap-2 px-3.5 py-2 rounded-lg bg-surface-container-high border border-outline-variant/50 text-primary hover:bg-surface-bright hover:border-primary/40 font-mono text-xs tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>Explorar código fuente</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      ) : null}
    </aside>
  );
}
