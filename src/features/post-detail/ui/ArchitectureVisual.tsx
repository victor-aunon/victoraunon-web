import { ArrowRight, Layers } from 'lucide-react';
import type { JSX } from 'react';
import type { ArchitectureDiagram, CoverImage } from '../domain/postDetailTypes';

interface ArchitectureVisualProps {
  diagram?: ArchitectureDiagram;
  coverImage?: CoverImage;
  articleTitle: string;
}

export default function ArchitectureVisual({
  diagram,
  coverImage,
  articleTitle,
}: ArchitectureVisualProps): JSX.Element | null {
  if (diagram && diagram.stages.length > 0) {
    return (
      <figure className="my-10 md:my-14 rounded-2xl bg-surface-container-low border border-outline-variant/40 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 md:px-7 border-b border-outline-variant/30 bg-surface-container">
          <div className="flex items-center gap-2.5 min-w-0">
            <Layers className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-widest text-on-surface truncate">
              {diagram.title}
            </span>
          </div>
          {diagram.version ? (
            <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-surface-container-high border border-primary-container/30 font-mono text-xs text-primary shrink-0">
              {diagram.version}
            </span>
          ) : null}
        </div>

        <div className="p-5 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {diagram.stages.map((stage, index) => (
              <div
                key={`${stage.step}-${stage.label}`}
                className="relative flex flex-col justify-between rounded-xl bg-surface-container border border-outline-variant/35 p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs tracking-widest text-primary">
                      ETAPA {stage.step}
                    </span>
                    {stage.metric ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded bg-secondary-container/40 border border-secondary/30 font-mono text-xs text-secondary">
                        {stage.metric}
                      </span>
                    ) : null}
                  </div>
                  <h2 className="font-serif text-xl text-on-surface mb-2">{stage.label}</h2>
                  <p className="font-sans text-sm leading-relaxed text-on-surface-variant">
                    {stage.detail}
                  </p>
                </div>

                {index < diagram.stages.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="hidden md:inline-flex items-center justify-center w-6 h-6 rounded-full bg-surface-container-high border border-outline-variant/40 text-primary absolute top-1/2 -right-5 -translate-y-1/2 z-10"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        {diagram.caption ? (
          <figcaption className="px-5 py-3.5 md:px-7 border-t border-outline-variant/25 bg-surface-container-lowest font-mono text-xs leading-relaxed text-outline">
            {diagram.caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  if (coverImage) {
    return (
      <figure className="my-10 md:my-14 rounded-2xl bg-surface-container-low border border-outline-variant/40 overflow-hidden">
        <img
          src={coverImage.url}
          alt={articleTitle}
          className="w-full max-h-96 object-cover object-center"
        />
        {coverImage.caption ? (
          <figcaption className="px-5 py-3.5 border-t border-outline-variant/25 bg-surface-container-lowest font-mono text-xs text-outline">
            {coverImage.caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  return null;
}
