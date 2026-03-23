'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { BookSection } from '@/types';
import { sections } from '@/data/sections';

import { CorePrinciplesSection } from '@/components/sections/CorePrinciplesSection';
import { VisualHierarchySection } from '@/components/sections/VisualHierarchySection';
import { ColorTheorySection } from '@/components/sections/ColorTheorySection';
import { TypographySection } from '@/components/sections/TypographySection';
import { LayoutGridSection } from '@/components/sections/LayoutGridSection';
import { DesignStylesSection } from '@/components/sections/DesignStylesSection';
import { UXLawsSection } from '@/components/sections/UXLawsSection';
import { UIComponentsSection } from '@/components/sections/UIComponentsSection';
import { AccessibilitySection } from '@/components/sections/AccessibilitySection';
import { MotionSection } from '@/components/sections/MotionSection';
import { DesignProcessSection } from '@/components/sections/DesignProcessSection';
import { ToolsSection } from '@/components/sections/ToolsSection';

const componentMap: Record<string, React.ComponentType> = {
  'core-principles': CorePrinciplesSection,
  'visual-hierarchy': VisualHierarchySection,
  'color-theory': ColorTheorySection,
  typography: TypographySection,
  'layout-grid': LayoutGridSection,
  'design-styles': DesignStylesSection,
  'ux-laws': UXLawsSection,
  'ui-components': UIComponentsSection,
  accessibility: AccessibilitySection,
  'motion-animation': MotionSection,
  'design-process': DesignProcessSection,
  'tools-resources': ToolsSection,
};

interface SectionPageProps {
  section: BookSection;
}

export function SectionPage({ section }: SectionPageProps) {
  const currentIndex = sections.findIndex((s) => s.slug === section.slug);
  const prevSection = currentIndex > 0 ? sections[currentIndex - 1] : null;
  const nextSection = currentIndex < sections.length - 1 ? sections[currentIndex + 1] : null;

  const SectionComponent = componentMap[section.slug];
  const sectionNum = String(section.sectionNumber).padStart(2, '0');
  const totalNum = String(sections.length).padStart(2, '0');

  const nav = section.styleConfig.nav;
  const navBgStyle = nav.bg.startsWith('linear') ? { backgroundImage: nav.bg } : { backgroundColor: nav.bg };

  const progress = ((currentIndex + 1) / sections.length) * 100;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-black/10">
        <div
          className="h-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%`, backgroundColor: nav.accentColor }}
        />
      </div>

      {/* Top nav — styled per section */}
      <nav
        className="sticky top-0 z-50 flex items-center justify-between px-4 md:px-8 h-[52px] shrink-0"
        style={{ ...navBgStyle, borderBottom: nav.border }}
      >
        {/* Left: Home */}
        <Link
          href="/"
          className={`text-sm flex items-center gap-2 transition-opacity hover:opacity-70 ${nav.fontStyle ?? 'font-black uppercase tracking-widest'}`}
          style={{ color: nav.homeColor }}
        >
          <span>←</span>
          <span className="hidden sm:inline">HOME</span>
        </Link>

        {/* Center: section number + title */}
        <div className="flex items-center gap-3 text-center">
          <span className="text-xs tabular-nums hidden sm:inline" style={{ color: nav.mutedColor }}>
            {sectionNum}/{totalNum}
          </span>
          <span className={`text-xs sm:text-sm ${nav.fontStyle ?? 'font-black uppercase tracking-widest'}`} style={{ color: nav.titleColor }}>
            <span className="hidden xs:inline sm:inline">{section.title}</span>
            <span className="sm:hidden">{section.emoji} {section.title}</span>
          </span>
        </div>

        {/* Right: prev/next */}
        <div className="flex items-center gap-1 md:gap-3">
          {prevSection ? (
            <Link
              href={`/section/${prevSection.slug}`}
              className={`text-xs flex items-center gap-1 transition-opacity hover:opacity-70 ${nav.fontStyle ?? 'font-black uppercase tracking-widest'}`}
              style={{ color: nav.mutedColor }}
              title={prevSection.title}
            >
              <span>←</span>
              <span className="hidden md:inline">PREV</span>
            </Link>
          ) : (
            <span className="text-xs flex items-center gap-1 opacity-20 cursor-not-allowed" style={{ color: nav.mutedColor }}>
              <span>←</span>
              <span className="hidden md:inline">PREV</span>
            </span>
          )}

          <span className="hidden md:inline opacity-20" style={{ color: nav.mutedColor }}>|</span>

          {nextSection ? (
            <Link
              href={`/section/${nextSection.slug}`}
              className={`text-xs flex items-center gap-1 transition-opacity hover:opacity-70 ${nav.fontStyle ?? 'font-black uppercase tracking-widest'}`}
              style={{ color: nav.accentColor }}
              title={nextSection.title}
            >
              <span className="hidden md:inline">NEXT</span>
              <span>→</span>
            </Link>
          ) : (
            <span className="text-xs flex items-center gap-1 opacity-20 cursor-not-allowed" style={{ color: nav.mutedColor }}>
              <span className="hidden md:inline">NEXT</span>
              <span>→</span>
            </span>
          )}
        </div>
      </nav>

      {/* Section content — fills remaining height */}
      <motion.main
        key={section.slug}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="flex-1 overflow-x-hidden"
        style={Object.fromEntries(
          Object.entries(section.styleConfig.cssVars).map(([k, v]) => [k, v])
        ) as React.CSSProperties}
      >
        {SectionComponent ? (
          <SectionComponent />
        ) : (
          <div className="flex items-center justify-center min-h-[60vh]">
            <p className="text-gray-400">Section content coming soon</p>
          </div>
        )}
      </motion.main>

      {/* Bottom nav — styled per section */}
      <nav
        className="flex items-center justify-between px-4 md:px-8 h-14 shrink-0"
        style={{ ...navBgStyle, borderTop: nav.border }}
      >
        <div className="flex-1">
          {prevSection ? (
            <Link href={`/section/${prevSection.slug}`} className="flex items-center gap-2 group">
              <span className="text-sm transition-opacity group-hover:opacity-70" style={{ color: nav.accentColor }}>←</span>
              <span className="text-xs hidden sm:inline transition-opacity group-hover:opacity-70" style={{ color: nav.mutedColor }}>
                {prevSection.title}
              </span>
            </Link>
          ) : (
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-sm transition-opacity group-hover:opacity-70" style={{ color: nav.accentColor }}>←</span>
              <span className="text-xs hidden sm:inline transition-opacity group-hover:opacity-70" style={{ color: nav.mutedColor }}>Home</span>
            </Link>
          )}
        </div>

        <div className="text-xs font-mono tabular-nums" style={{ color: nav.mutedColor }}>
          {sectionNum} / {totalNum}
        </div>

        <div className="flex-1 flex justify-end">
          {nextSection ? (
            <Link href={`/section/${nextSection.slug}`} className="flex items-center gap-2 group">
              <span className="text-xs hidden sm:inline transition-opacity group-hover:opacity-70" style={{ color: nav.mutedColor }}>
                {nextSection.title}
              </span>
              <span className="text-sm transition-opacity group-hover:opacity-70" style={{ color: nav.accentColor }}>→</span>
            </Link>
          ) : (
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-xs hidden sm:inline transition-opacity group-hover:opacity-70" style={{ color: nav.mutedColor }}>Back to Home</span>
              <span className="text-sm transition-opacity group-hover:opacity-70" style={{ color: nav.accentColor }}>→</span>
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
