'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export type CopyFeedbackState = 'idle' | 'copied' | 'error';

const COPIED_RESET_MS = 2000;
const ERROR_RESET_MS = 3000;

export function useCopyFeedback(): {
  status: CopyFeedbackState;
  copyText: (value: string) => Promise<void>;
} {
  const [status, setStatus] = useState<CopyFeedbackState>('idle');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleReset = useCallback((delayMs: number) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setStatus('idle');
      timerRef.current = null;
    }, delayMs);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const copyText = useCallback(
    async (value: string) => {
      try {
        if (!navigator.clipboard?.writeText) {
          throw new Error('Clipboard API unavailable');
        }
        await navigator.clipboard.writeText(value);
        setStatus('copied');
        scheduleReset(COPIED_RESET_MS);
      } catch {
        setStatus('error');
        scheduleReset(ERROR_RESET_MS);
      }
    },
    [scheduleReset],
  );

  return { status, copyText };
}
