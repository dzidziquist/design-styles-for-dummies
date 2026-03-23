'use client';

import { motion } from 'framer-motion';

const typeClasses = [
  {
    name: 'Serif',
    family: 'Georgia, "Times New Roman", serif',
    example: 'The quick brown fox',
    note: 'Classic, trustworthy, editorial. Great for long-form reading.',
  },
  {
    name: 'Sans-Serif',
    family: 'Inter, Helvetica, Arial, sans-serif',
    example: 'The quick brown fox',
    note: 'Clean, modern, versatile. Dominates digital interfaces.',
  },
  {
    name: 'Monospace',
    family: '"Courier New", Courier, monospace',
    example: 'The quick brown fox',
    note: 'Technical, code-like, retro. Perfect for data and code.',
  },
  {
    name: 'Display',
    family: '"Arial Black", Impact, sans-serif',
    example: 'The quick',
    note: 'Expressive, decorative. Use for headlines only — never body.',
  },
  {
    name: 'Script',
    family: '"Brush Script MT", cursive',
    example: 'The quick brown fox',
    note: 'Elegant, personal, handwritten feel. Use sparingly.',
  },
];

const typeScale = [
  { label: 'xs', size: '0.75rem', px: '12px' },
  { label: 'sm', size: '0.875rem', px: '14px' },
  { label: 'base', size: '1rem', px: '16px' },
  { label: 'lg', size: '1.125rem', px: '18px' },
  { label: 'xl', size: '1.25rem', px: '20px' },
  { label: '2xl', size: '1.5rem', px: '24px' },
  { label: '3xl', size: '1.875rem', px: '30px' },
  { label: '4xl', size: '2.25rem', px: '36px' },
  { label: '5xl', size: '3rem', px: '48px' },
  { label: '6xl', size: '3.75rem', px: '60px' },
];

const pairingRules = {
  dos: [
    'Pair a serif headline with a sans-serif body — contrast creates interest',
    'Use one display font maximum — two display fonts fight each other',
    'Establish a clear size hierarchy — 3 sizes minimum: H1, body, caption',
  ],
  donts: [
    'Never pair two display fonts — visual chaos, no hierarchy',
    'Don\'t use more than 3 typefaces on one page — restraint is a virtue',
    'Avoid mixing two similar fonts — if they\'re close, just pick one',
  ],
};

export function TypographySection() {
  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#1a1a1a] py-16 px-6 md:px-12">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-20 text-center"
      >
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#E8B600] mb-4">Section 04</p>
        <div className="text-[20vw] md:text-[16rem] font-black leading-none text-[#1a1a1a] tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
          Aa
        </div>
        <p className="text-lg text-gray-500 max-w-xl mx-auto -mt-4">
          95% of design is typography. No pressure.
        </p>
      </motion.div>

      {/* Type Classifications */}
      <div className="max-w-5xl mx-auto mb-20">
        <h2 className="text-3xl font-black uppercase mb-8 tracking-tight border-b-4 border-[#1a1a1a] pb-2">
          Type Classifications
        </h2>
        <div className="space-y-4">
          {typeClasses.map((tc, i) => (
            <motion.div
              key={tc.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="grid grid-cols-[80px_1fr_1fr] gap-6 items-center py-5 border-b border-gray-200"
            >
              <span className="text-xs font-black uppercase tracking-wider text-[#E8B600]">{tc.name}</span>
              <p className="text-2xl md:text-3xl" style={{ fontFamily: tc.family }}>{tc.example}</p>
              <p className="text-xs text-gray-500">{tc.note}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Type Scale */}
      <div className="max-w-5xl mx-auto mb-20">
        <h2 className="text-3xl font-black uppercase mb-8 tracking-tight border-b-4 border-[#1a1a1a] pb-2">
          Type Scale
        </h2>
        <p className="text-sm text-gray-500 mb-6">The Golden Ratio scale (1.618×) produces harmonious, naturally pleasing size jumps.</p>
        <div className="space-y-2">
          {typeScale.map((t) => (
            <div key={t.label} className="flex items-baseline gap-4">
              <span className="text-xs font-mono text-gray-400 w-16 shrink-0">{t.label}</span>
              <span className="text-xs font-mono text-gray-400 w-12 shrink-0">{t.px}</span>
              <span
                className="font-semibold text-[#1a1a1a] leading-tight"
                style={{ fontSize: t.size }}
              >
                Design
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Font Pairing Rules */}
      <div className="max-w-5xl mx-auto mb-20">
        <h2 className="text-3xl font-black uppercase mb-8 tracking-tight border-b-4 border-[#1a1a1a] pb-2">
          Font Pairing Rules
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-black text-green-700 uppercase mb-4">✓ Do</h3>
            <div className="space-y-3">
              {pairingRules.dos.map((rule, i) => (
                <div key={i} className="flex gap-3 p-3 bg-green-50 border-l-4 border-green-400">
                  <span className="text-green-600 font-black text-sm shrink-0">✓</span>
                  <p className="text-sm text-green-900">{rule}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-black text-red-700 uppercase mb-4">✗ Don&apos;t</h3>
            <div className="space-y-3">
              {pairingRules.donts.map((rule, i) => (
                <div key={i} className="flex gap-3 p-3 bg-red-50 border-l-4 border-red-400">
                  <span className="text-red-600 font-black text-sm shrink-0">✗</span>
                  <p className="text-sm text-red-900">{rule}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Anatomy of a Letter */}
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-black uppercase mb-8 tracking-tight border-b-4 border-[#1a1a1a] pb-2">
          Anatomy of a Letter
        </h2>
        <div className="bg-white border-2 border-gray-200 p-8">
          <div className="relative">
            {/* Reference letter */}
            <div
              className="text-[160px] font-black leading-none text-[#1a1a1a] select-none"
              style={{ fontFamily: 'Georgia, serif', letterSpacing: '-0.02em' }}
            >
              Hpg
            </div>

            {/* Annotation lines */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              {[
                { name: 'Cap Height', desc: 'Top of uppercase letters (H)' },
                { name: 'X-Height', desc: 'Height of lowercase without ascenders' },
                { name: 'Ascender', desc: 'Part that rises above x-height' },
                { name: 'Descender', desc: 'Part that drops below baseline (p, g)' },
                { name: 'Baseline', desc: 'The line letters sit on' },
                { name: 'Bowl', desc: 'The curved closed part of p, b, d' },
              ].map((a) => (
                <div key={a.name} className="border-l-2 border-[#E8B600] pl-3">
                  <p className="font-black text-[#1a1a1a]">{a.name}</p>
                  <p className="text-xs text-gray-500">{a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
