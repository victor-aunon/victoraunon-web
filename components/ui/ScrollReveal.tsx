'use client';

import { useEffect, useRef, useState, type JSX, type ReactNode } from 'react';

interface ScrollRevealProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delayMs?: number;
}

type RevealState = 'idle' | 'armed' | 'visible';

export default function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
}: ScrollRevealProps): JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<RevealState>('idle');

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (prefersReduced) {
      return;
    }

    const rect = node.getBoundingClientRect();
    const isBelowFold = rect.top > window.innerHeight * 0.92;
    if (!isBelowFold) {
      return;
    }

    setState('armed');

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState('visible');
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -48px 0px', threshold: 0.06 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const transitionDelay = state === 'visible' && delayMs > 0 ? `${delayMs}ms` : undefined;

  return (
    <div
      ref={containerRef}
      data-reveal={state}
      style={transitionDelay ? { transitionDelay } : undefined}
      className={`atelier-reveal ${className}`.trim()}
    >
      {children}
    </div>
  );
}
