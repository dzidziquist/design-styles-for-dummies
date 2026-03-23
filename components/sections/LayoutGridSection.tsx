'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const spacingSteps = [4, 8, 16, 24, 32, 48, 64];

const layoutPatterns = [
  {
    name: 'Hero + Content',
    description: 'Full-width hero, then content below — the workhorse of landing pages',
    diagram: (
      <div className="space-y-1">
        <div className="h-8 bg-[#0066FF] w-full" />
        <div className="h-3 bg-[#0066FF]/40 w-full" />
        <div className="h-3 bg-[#0066FF]/40 w-4/5" />
        <div className="h-3 bg-[#0066FF]/40 w-3/5" />
      </div>
    ),
  },
  {
    name: 'Two-Column',
    description: 'Content left, sidebar right. Classic for articles and dashboards.',
    diagram: (
      <div className="flex gap-1 h-20">
        <div className="flex-1 bg-[#0066FF]/60" />
        <div className="w-1/3 bg-[#0066FF]/30" />
      </div>
    ),
  },
  {
    name: 'Card Grid',
    description: '3 or 4 cards across — perfect for products, team bios, blog posts.',
    diagram: (
      <div className="grid grid-cols-3 gap-1">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-8 bg-[#0066FF]/50" />
        ))}
      </div>
    ),
  },
  {
    name: 'Magazine Layout',
    description: 'Mixed column spans — editorial, dynamic, print-inspired.',
    diagram: (
      <div className="grid grid-cols-3 gap-1">
        <div className="col-span-2 h-16 bg-[#0066FF]" />
        <div className="space-y-1">
          <div className="h-7 bg-[#0066FF]/50" />
          <div className="h-7 bg-[#0066FF]/30" />
        </div>
        <div className="h-8 bg-[#0066FF]/40" />
        <div className="h-8 bg-[#0066FF]/60" />
        <div className="h-8 bg-[#0066FF]/40" />
      </div>
    ),
  },
];

const breakpoints = [
  { name: 'Mobile', width: '375px', cols: '1 column', icon: '📱' },
  { name: 'Tablet', width: '768px', cols: '2-4 columns', icon: '📟' },
  { name: 'Desktop', width: '1280px', cols: '12 columns', icon: '🖥️' },
  { name: 'Wide', width: '1536px', cols: '12–16 columns', icon: '🖥️' },
];

export function LayoutGridSection() {
  const [activeColumns, setActiveColumns] = useState<Set<number>>(new Set([1, 3, 5, 7, 9, 11]));

  const toggleColumn = (col: number) => {
    setActiveColumns((prev) => {
      const next = new Set(prev);
      if (next.has(col)) {
        next.delete(col);
      } else {
        next.add(col);
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[#F0F4FF] text-[#0a0a2e] py-16 px-6 md:px-12">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-20 text-center"
      >
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#0066FF] mb-4">Section 05</p>
        <h1 className="text-4xl sm:text-5xl md:text-8xl font-black tracking-tight leading-none mb-6 text-[#0a0a2e]">
          STRUCTURE IS<br />
          <span className="text-[#0066FF]">INVISIBLE.</span><br />
          UNTIL IT&apos;S BROKEN.
        </h1>
        <p className="text-lg text-[#0a0a2e]/60 max-w-xl mx-auto">
          Grids are the scaffolding of every great layout. You don&apos;t see them — until someone ignores them.
        </p>
      </motion.div>

      {/* Interactive 12-column grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="max-w-5xl mx-auto mb-20 bg-white border-2 border-[#0066FF] p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-black uppercase text-[#0a0a2e]">12-Column Grid</h2>
          <span className="text-xs text-gray-500">Click columns to toggle</span>
        </div>

        <div className="grid grid-cols-12 gap-1 mb-4">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((col) => (
            <button
              key={col}
              onClick={() => toggleColumn(col)}
              className="h-24 text-xs font-bold transition-all duration-200 border"
              style={{
                background: activeColumns.has(col) ? '#0066FF' : 'transparent',
                color: activeColumns.has(col) ? '#fff' : '#0066FF',
                borderColor: '#0066FF',
              }}
            >
              {col}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-500 text-center">
          {activeColumns.size} of 12 columns active — gutter is the space between
        </p>
      </motion.div>

      {/* 4px/8px spacing system */}
      <div className="max-w-5xl mx-auto mb-20">
        <h2 className="text-2xl font-black uppercase mb-6 tracking-tight text-[#0a0a2e]">
          The 8-Point Spacing System
        </h2>
        <p className="text-sm text-[#0a0a2e]/60 mb-8">
          All spacing is a multiple of 4px (or 8px). This creates rhythm and prevents arbitrary, mismatched values.
        </p>
        <div className="space-y-3">
          {spacingSteps.map((px) => (
            <div key={px} className="flex items-center gap-4">
              <span className="text-xs font-mono text-gray-500 w-12">{px}px</span>
              <div
                className="bg-[#0066FF] h-6"
                style={{ width: px * 2 }}
              />
              <span className="text-xs text-gray-500 font-mono">{px / 4}× base</span>
            </div>
          ))}
        </div>
      </div>

      {/* Layout patterns */}
      <div className="max-w-5xl mx-auto mb-20">
        <h2 className="text-2xl font-black uppercase mb-6 tracking-tight text-[#0a0a2e]">
          Common Layout Patterns
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {layoutPatterns.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="bg-white border-2 border-[#0066FF]/30 p-5"
            >
              <div className="mb-4 p-3 bg-[#F0F4FF]">{p.diagram}</div>
              <h3 className="font-black text-sm uppercase text-[#0a0a2e] mb-1">{p.name}</h3>
              <p className="text-xs text-gray-500">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Breakpoints */}
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-black uppercase mb-6 tracking-tight text-[#0a0a2e]">
          Responsive Breakpoints
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#0066FF] text-white">
                <th className="text-left p-3 font-black uppercase text-xs tracking-wider">Device</th>
                <th className="text-left p-3 font-black uppercase text-xs tracking-wider">Breakpoint</th>
                <th className="text-left p-3 font-black uppercase text-xs tracking-wider">Grid</th>
              </tr>
            </thead>
            <tbody>
              {breakpoints.map((bp, i) => (
                <tr key={bp.name} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F0F4FF]'}>
                  <td className="p-3 font-bold">
                    <span className="mr-2">{bp.icon}</span>{bp.name}
                  </td>
                  <td className="p-3 font-mono text-[#0066FF]">{bp.width}</td>
                  <td className="p-3 text-gray-600">{bp.cols}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
