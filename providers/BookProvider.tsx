'use client';
import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { BookContextValue } from '@/types';
import { sections } from '@/data/sections';

const BookContext = createContext<BookContextValue | null>(null);

export function BookProvider({ children }: { children: ReactNode }) {
  const [currentSection, setCurrentSection] = useState(0);
  const [isFlipping, setIsFlippingState] = useState(false);
  const [flipDirection, setFlipDirection] = useState<'forward' | 'backward'>('forward');
  const [isTOCOpen, setIsTOCOpen] = useState(false);
  const total = sections.length;

  const goToSection = useCallback((n: number) => {
    if (n < 0 || n >= total || isFlipping) return;
    setFlipDirection(n > currentSection ? 'forward' : 'backward');
    setIsFlippingState(true);
    setTimeout(() => {
      setCurrentSection(n);
      setIsFlippingState(false);
    }, 500);
  }, [currentSection, total, isFlipping]);

  const goNext = useCallback(() => goToSection(currentSection + 1), [goToSection, currentSection]);
  const goPrev = useCallback(() => goToSection(currentSection - 1), [goToSection, currentSection]);

  return (
    <BookContext.Provider value={{
      currentSection, totalSections: total, isFlipping, flipDirection, isTOCOpen,
      goToSection, goNext, goPrev,
      openTOC: () => setIsTOCOpen(true),
      closeTOC: () => setIsTOCOpen(false),
      setFlipping: setIsFlippingState,
    }}>
      {children}
    </BookContext.Provider>
  );
}

export function useBook() {
  const ctx = useContext(BookContext);
  if (!ctx) throw new Error('useBook must be used within BookProvider');
  return ctx;
}
