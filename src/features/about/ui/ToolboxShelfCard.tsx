import { Compass, Database, Layers } from 'lucide-react';
import type { JSX } from 'react';
import type { AboutAccentTone, ToolboxIconKey, ToolboxShelf } from '../domain/aboutTypes';

interface ToolboxShelfCardProps {
  readonly shelf: ToolboxShelf;
}

const TONE_HEADER_CLASSES: Record<AboutAccentTone, string> = {
  primary: 'text-primary-container',
  secondary: 'text-secondary',
  tertiary: 'text-tertiary',
};

const TONE_INDEX_CLASSES: Record<AboutAccentTone, string> = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  tertiary: 'text-tertiary',
};

function renderShelfIcon(iconKey: ToolboxIconKey): JSX.Element {
  if (iconKey === 'database') {
    return <Database className="w-5 h-5 shrink-0" aria-hidden="true" />;
  }
  if (iconKey === 'compass') {
    return <Compass className="w-5 h-5 shrink-0" aria-hidden="true" />;
  }
  return <Layers className="w-5 h-5 shrink-0" aria-hidden="true" />;
}

export default function ToolboxShelfCard({ shelf }: ToolboxShelfCardProps): JSX.Element {
  return (
    <article className="atelier-hover-shell h-full">
      <div className="atelier-hover-surface h-full p-7 rounded-xl bg-surface-container-low border border-outline-variant/30 hover:border-primary-container/40 transition-colors duration-200 flex flex-col justify-between">
        <div>
          <div className={`flex items-center gap-2.5 mb-5 ${TONE_HEADER_CLASSES[shelf.tone]}`}>
            {renderShelfIcon(shelf.iconKey)}
            <h3 className="font-mono text-xs tracking-wider uppercase font-medium">
              {shelf.title}
            </h3>
          </div>

          <ol className="space-y-4 font-sans text-sm md:text-base text-on-surface">
            {shelf.items.map((item, idx) => (
              <li
                key={item.name}
                className={
                  idx < shelf.items.length - 1
                    ? 'flex items-start justify-between gap-3 border-b border-outline-variant/15 pb-3'
                    : 'flex items-start justify-between gap-3 pb-1'
                }
              >
                <div>
                  <span className="font-medium text-on-surface block">{item.name}</span>
                  <span className="text-xs text-outline font-normal leading-relaxed block mt-0.5">
                    {item.note}
                  </span>
                </div>
                <span className={`font-mono text-xs shrink-0 ${TONE_INDEX_CLASSES[shelf.tone]}`}>
                  {item.index}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-6 pt-4 border-t border-outline-variant/20 font-mono text-xs text-outline">
          {shelf.priorityNote}
        </div>
      </div>
    </article>
  );
}
