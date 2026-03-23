'use client';
import { useEffect } from 'react';
import { useBook } from '@/providers/BookProvider';

export function useKeyboardNav() {
  const { goNext, goPrev, openTOC, closeTOC, isTOCOpen } = useBook();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goNext();
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') goPrev();
      if (e.key === 't' || e.key === 'T') isTOCOpen ? closeTOC() : openTOC();
      if (e.key === 'Escape') closeTOC();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [goNext, goPrev, openTOC, closeTOC, isTOCOpen]);
}
