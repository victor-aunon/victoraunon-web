'use client';

import {
  Children,
  createContext,
  isValidElement,
  useContext,
  type JSX,
  type ReactNode,
} from 'react';
import { AlertCircle, Check, Copy, FileCode2 } from 'lucide-react';
import { useCopyFeedback } from './useCopyFeedback';

const InsideCodeBlockContext = createContext(false);

interface CodeBlockProps {
  filename?: string;
  language?: string;
  children?: ReactNode;
}

function extractTextContent(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractTextContent).join('');
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractTextContent(node.props.children);
  }
  return '';
}

function inferLanguage(node: ReactNode): string | undefined {
  let detected: string | undefined;
  Children.forEach(node, (child) => {
    if (detected || !isValidElement<{ className?: string; children?: ReactNode }>(child)) return;
    const className = child.props.className ?? '';
    const match = /language-([a-z0-9-]+)/i.exec(className);
    if (match) {
      detected = match[1];
      return;
    }
    detected = inferLanguage(child.props.children);
  });
  return detected;
}

export default function CodeBlock({ filename, language, children }: CodeBlockProps): JSX.Element {
  const isNested = useContext(InsideCodeBlockContext);
  const { status, copyText } = useCopyFeedback();

  if (isNested) {
    return <>{children}</>;
  }

  const resolvedLabel = filename || language || inferLanguage(children) || 'código';

  const handleCopy = (): void => {
    const rawCode = extractTextContent(children).replace(/\n$/, '');
    void copyText(rawCode);
  };

  return (
    <InsideCodeBlockContext.Provider value={true}>
      <div className="not-prose my-8 rounded-xl bg-surface-container-lowest border border-outline-variant/40 overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-surface-container border-b border-outline-variant/30">
          <div className="flex items-center gap-2 min-w-0 font-mono text-xs text-on-surface-variant">
            <FileCode2 className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
            <span className="truncate">{resolvedLabel}</span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-container-high border border-outline-variant/50 text-on-surface-variant hover:text-primary hover:border-primary/40 font-mono text-xs transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {status === 'copied' ? (
              <Check className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
            ) : status === 'error' ? (
              <AlertCircle className="w-3.5 h-3.5 text-tertiary shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
            <span aria-live="polite">
              {status === 'copied'
                ? 'Copiado'
                : status === 'error'
                  ? 'No se pudo copiar automáticamente'
                  : 'Copiar código'}
            </span>
          </button>
        </div>

        <div className="overflow-x-auto p-4 md:p-5">
          <pre className="font-mono text-sm leading-relaxed text-on-surface m-0 bg-transparent">
            {children}
          </pre>
        </div>
      </div>
    </InsideCodeBlockContext.Provider>
  );
}
