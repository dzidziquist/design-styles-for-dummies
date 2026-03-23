'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const hierarchyTools = [
  {
    name: 'SIZE',
    description: 'Bigger = more important. The eye always goes to the largest element first.',
    noHierarchy: (
      <div className="space-y-1">
        <p className="text-sm">Main headline here</p>
        <p className="text-sm">A subheading line</p>
        <p className="text-sm">Body copy that explains the thing in more detail.</p>
        <p className="text-sm">Fine print caption text</p>
      </div>
    ),
    withHierarchy: (
      <div className="space-y-1">
        <p className="text-2xl font-black">Main headline here</p>
        <p className="text-base font-semibold text-gray-700">A subheading line</p>
        <p className="text-sm text-gray-600">Body copy that explains the thing in more detail.</p>
        <p className="text-xs text-gray-400">Fine print caption text</p>
      </div>
    ),
  },
  {
    name: 'WEIGHT',
    description: 'Bold demands attention. Light whispers. Use weight to control emphasis.',
    noHierarchy: (
      <div className="space-y-1">
        <p className="text-sm font-normal">Important action</p>
        <p className="text-sm font-normal">Secondary option</p>
        <p className="text-sm font-normal">Cancel</p>
      </div>
    ),
    withHierarchy: (
      <div className="space-y-1">
        <p className="text-sm font-black">Important action</p>
        <p className="text-sm font-medium text-gray-600">Secondary option</p>
        <p className="text-sm font-light text-gray-400">Cancel</p>
      </div>
    ),
  },
  {
    name: 'COLOR',
    description: 'High contrast draws the eye. Low contrast recedes. Use color to rank importance.',
    noHierarchy: (
      <div className="space-y-1">
        <p className="text-sm text-gray-400">CTA Button</p>
        <p className="text-sm text-gray-400">Page title</p>
        <p className="text-sm text-gray-400">Navigation item</p>
      </div>
    ),
    withHierarchy: (
      <div className="space-y-1">
        <p className="text-sm font-bold text-[#FF6B35]">CTA Button</p>
        <p className="text-sm font-semibold text-[#1a1a1a]">Page title</p>
        <p className="text-sm text-gray-500">Navigation item</p>
      </div>
    ),
  },
  {
    name: 'POSITION',
    description: 'Top-left gets seen first (in LTR cultures). Bury the unimportant at the bottom.',
    noHierarchy: (
      <div className="p-2 bg-gray-100 text-xs space-y-1">
        <p>Footer disclaimer</p>
        <p className="font-bold">PRIMARY CTA</p>
        <p>Secondary link</p>
        <p>Tagline</p>
      </div>
    ),
    withHierarchy: (
      <div className="p-2 bg-gray-100 text-xs space-y-1">
        <p className="font-black text-sm">PRIMARY CTA</p>
        <p className="font-medium">Tagline</p>
        <p className="text-gray-500">Secondary link</p>
        <p className="text-gray-400 text-xs">Footer disclaimer</p>
      </div>
    ),
  },
  {
    name: 'SPACING',
    description: 'More space = more importance. Cramped items feel equal. Space creates breathing room.',
    noHierarchy: (
      <div className="text-sm space-y-0">
        <p className="font-bold">Section Title</p>
        <p>Paragraph of body text that flows together with the headline and feels like one undifferentiated block.</p>
      </div>
    ),
    withHierarchy: (
      <div className="text-sm">
        <p className="font-black text-base mb-3">Section Title</p>
        <p className="text-gray-600 leading-relaxed">Paragraph of body text that flows together with the headline and feels like one undifferentiated block.</p>
      </div>
    ),
  },
];

export function VisualHierarchySection() {
  const [hierarchyOn, setHierarchyOn] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFF8F5] text-[#1a1a1a] py-16 px-6 md:px-12">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#FF6B35] mb-4">Section 02</p>
        <h1 className="text-4xl sm:text-5xl md:text-8xl font-black tracking-tight text-[#1a1a1a] leading-none mb-6">
          YOUR EYES ARE<br />BEING MANIPULATED
        </h1>
        <p className="text-lg text-gray-500 max-w-xl mx-auto">
          Hierarchy is the designer&apos;s remote control. Here&apos;s how to use it.
        </p>
      </motion.div>

      {/* Interactive toggle demo */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="max-w-2xl mx-auto mb-16 bg-white p-8 border-2 border-[#FF6B35]"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-black uppercase">Live Demo</h2>
          <button
            onClick={() => setHierarchyOn(!hierarchyOn)}
            className="flex items-center gap-3 px-4 py-2 font-bold text-sm uppercase tracking-wide transition-colors"
            style={{
              background: hierarchyOn ? '#FF6B35' : '#f0f0f0',
              color: hierarchyOn ? '#fff' : '#1a1a1a',
              border: '2px solid #1a1a1a',
            }}
          >
            <span className={`w-3 h-3 rounded-full ${hierarchyOn ? 'bg-white' : 'bg-gray-400'}`} />
            {hierarchyOn ? 'HIERARCHY ON' : 'HIERARCHY OFF'}
          </button>
        </div>

        <motion.div
          key={String(hierarchyOn)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="p-4 bg-gray-50 border border-gray-200"
        >
          {hierarchyOn ? (
            <div>
              <h2 className="text-3xl font-black text-[#1a1a1a] mb-1">Design for Humans</h2>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Not just aesthetics — real communication</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-2">
                Visual hierarchy guides your reader through content in order of importance. The brain processes visual contrast instantly.
              </p>
              <p className="text-xs text-gray-400">Last updated 2024 · 5 min read</p>
            </div>
          ) : (
            <div>
              <p className="text-sm">Design for Humans</p>
              <p className="text-sm">Not just aesthetics — real communication</p>
              <p className="text-sm">Visual hierarchy guides your reader through content in order of importance. The brain processes visual contrast instantly.</p>
              <p className="text-sm">Last updated 2024 · 5 min read</p>
            </div>
          )}
        </motion.div>
        <p className="text-xs text-gray-400 mt-3 text-center">Toggle between flat and hierarchical layout</p>
      </motion.div>

      {/* 5 Hierarchy tools */}
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-black uppercase mb-8 tracking-tight">
          5 Tools of Hierarchy
        </h2>
        <div className="space-y-6">
          {hierarchyTools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="bg-white border-2 border-gray-200 p-6 grid md:grid-cols-[120px_1fr_1fr] gap-6 items-start"
            >
              <div>
                <span className="text-[#FF6B35] font-black text-lg uppercase">{tool.name}</span>
                <p className="text-xs text-gray-500 mt-1 leading-snug">{tool.description}</p>
              </div>
              <div className="p-4 bg-red-50 border border-red-100">
                <p className="text-xs font-bold text-red-400 uppercase mb-2">No Hierarchy</p>
                {tool.noHierarchy}
              </div>
              <div className="p-4 bg-green-50 border border-green-100">
                <p className="text-xs font-bold text-green-600 uppercase mb-2">With Hierarchy</p>
                {tool.withHierarchy}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
