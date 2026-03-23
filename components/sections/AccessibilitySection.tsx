'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const pourPrinciples = [
  {
    letter: 'P',
    name: 'Perceivable',
    description: 'Can users perceive all content? Information must be presented in ways users can detect.',
    examples: ['Alt text on images', 'Captions on video', 'Color not the only signal', 'Sufficient color contrast'],
  },
  {
    letter: 'O',
    name: 'Operable',
    description: 'Can users operate all interactions? All UI must be accessible by keyboard and not require precise motion.',
    examples: ['Keyboard navigation', 'Focus indicators', 'No time limits', 'Skip navigation links'],
  },
  {
    letter: 'U',
    name: 'Understandable',
    description: 'Is content comprehensible? Users must be able to understand both the UI and the information.',
    examples: ['Plain language', 'Consistent navigation', 'Error prevention', 'Clear labels'],
  },
  {
    letter: 'R',
    name: 'Robust',
    description: 'Does it work with assistive tech? Content must be compatible with current and future tools.',
    examples: ['Valid HTML', 'ARIA labels', 'Screen reader support', 'Progressive enhancement'],
  },
];

const quickWins = [
  'Add alt text to every meaningful image',
  'Ensure 4.5:1 contrast ratio for body text',
  'Never use color alone to convey information',
  'Make all interactive elements keyboard accessible',
  'Add visible focus indicators (never remove :focus)',
  'Use semantic HTML — <button>, <nav>, <main>',
  'Label every form field explicitly',
  'Provide error messages that explain how to fix',
  'Test with a screen reader (VoiceOver / NVDA)',
  'Don\'t auto-play audio or video with sound',
];

const altExamples = [
  { bad: 'image.jpg', good: 'Designer sketching wireframes on paper at a wooden desk', type: 'Image of person working' },
  { bad: 'icon', good: 'Search', type: 'Search icon button' },
  { bad: 'graph', good: 'Bar chart showing 40% increase in users from Q1 to Q4 2024', type: 'Data visualization' },
  { bad: '', good: '' /* decorative — alt="" is correct */, type: 'Decorative divider', note: 'alt="" — intentionally empty for decorative images' },
];

function ContrastChecker() {
  const [textColor, setTextColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');

  function hexToRgb(hex: string) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return [r, g, b];
  }

  function luminance([r, g, b]: number[]) {
    const sRGB = [r, g, b].map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * sRGB[0] + 0.7152 * sRGB[1] + 0.0722 * sRGB[2];
  }

  const l1 = luminance(hexToRgb(textColor));
  const l2 = luminance(hexToRgb(bgColor));
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  const ratio = (bright + 0.05) / (dark + 0.05);

  const passAA = ratio >= 4.5;
  const passAAA = ratio >= 7;
  const passAALarge = ratio >= 3;

  return (
    <div className="bg-gray-50 border-2 border-gray-200 p-6">
      <h3 className="font-black text-lg mb-4 uppercase">Interactive Contrast Checker</h3>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-bold uppercase mb-1">Text Color</label>
          <div className="flex items-center gap-2">
            <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="w-10 h-10 rounded cursor-pointer border border-gray-300" />
            <input type="text" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="font-mono text-sm border border-gray-300 px-2 py-1 w-28" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase mb-1">Background Color</label>
          <div className="flex items-center gap-2">
            <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="w-10 h-10 rounded cursor-pointer border border-gray-300" />
            <input type="text" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="font-mono text-sm border border-gray-300 px-2 py-1 w-28" />
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="p-6 mb-4 text-center text-xl font-bold rounded" style={{ background: bgColor, color: textColor }}>
        Sample Text Preview
      </div>

      {/* Results */}
      <div className="flex gap-3 flex-wrap">
        <div className="flex-1 text-center p-3 bg-white border border-gray-200 rounded">
          <p className="text-3xl font-black">{ratio.toFixed(2)}:1</p>
          <p className="text-xs text-gray-500">Contrast Ratio</p>
        </div>
        {[
          { label: 'AA (4.5:1)', pass: passAA, desc: 'Body text' },
          { label: 'AA Large (3:1)', pass: passAALarge, desc: 'Large text' },
          { label: 'AAA (7:1)', pass: passAAA, desc: 'Enhanced' },
        ].map((result) => (
          <div key={result.label} className={`flex-1 text-center p-3 rounded border ${result.pass ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'}`}>
            <p className={`text-2xl font-black ${result.pass ? 'text-green-700' : 'text-red-600'}`}>{result.pass ? '✓' : '✕'}</p>
            <p className="text-xs font-bold">{result.label}</p>
            <p className="text-xs text-gray-500">{result.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AccessibilitySection() {
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

  return (
    <div className="min-h-screen bg-white text-black py-16 px-6 md:px-12">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#0077CC] mb-4">Section 09</p>
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight leading-none mb-6 text-black">
          GOOD DESIGN<br />
          WORKS FOR<br />
          <span className="text-[#0077CC]">EVERYONE.</span><br />
          FULL STOP.
        </h1>
        <p className="text-lg text-gray-600 max-w-xl mx-auto">
          1 in 4 adults has a disability. Accessibility isn&apos;t a feature — it&apos;s a baseline requirement.
        </p>
      </motion.div>

      {/* POUR */}
      <div className="max-w-5xl mx-auto mb-16">
        <h2 className="text-3xl font-black uppercase mb-8 tracking-tight border-b-4 border-black pb-2">POUR Principles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {pourPrinciples.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="border-2 border-black p-6"
            >
              <div className="flex items-start gap-4 mb-3">
                <span className="text-5xl font-black text-[#0077CC]">{p.letter}</span>
                <div>
                  <h3 className="text-xl font-black text-black">{p.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{p.description}</p>
                </div>
              </div>
              <ul className="space-y-1">
                {p.examples.map((ex) => (
                  <li key={ex} className="text-xs flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#0077CC] rounded-full shrink-0" />
                    {ex}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Contrast checker */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="max-w-3xl mx-auto mb-16"
      >
        <h2 className="text-3xl font-black uppercase mb-8 tracking-tight border-b-4 border-black pb-2">WCAG Contrast</h2>
        <ContrastChecker />
      </motion.div>

      {/* Quick wins */}
      <div className="max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl font-black uppercase mb-6 tracking-tight border-b-4 border-black pb-2">Quick Wins Checklist</h2>
        <div className="space-y-2">
          {quickWins.map((win, i) => (
            <label
              key={i}
              className="flex items-start gap-3 p-3 border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <input
                type="checkbox"
                checked={checkedItems.has(i)}
                onChange={() => {
                  setCheckedItems((prev) => {
                    const n = new Set(prev);
                    n.has(i) ? n.delete(i) : n.add(i);
                    return n;
                  });
                }}
                className="mt-0.5 accent-[#0077CC]"
              />
              <span className={`text-sm ${checkedItems.has(i) ? 'line-through text-gray-400' : 'text-black'}`}>{win}</span>
            </label>
          ))}
        </div>
        {checkedItems.size > 0 && (
          <p className="text-xs text-[#0077CC] font-bold mt-3">{checkedItems.size}/{quickWins.length} wins completed</p>
        )}
      </div>

      {/* Alt text examples */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-black uppercase mb-6 tracking-tight border-b-4 border-black pb-2">Alt Text: Good vs Bad</h2>
        <div className="space-y-3">
          {altExamples.map((ex, i) => (
            <div key={i} className="border border-gray-200 p-4">
              <p className="text-xs font-bold text-gray-500 uppercase mb-2">{ex.type}</p>
              {ex.note ? (
                <p className="text-sm font-mono text-[#0077CC]">{ex.note}</p>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-red-50 p-3">
                    <p className="text-xs font-bold text-red-600 mb-1">✕ Bad</p>
                    <code className="text-xs text-red-800 font-mono">alt=&quot;{ex.bad}&quot;</code>
                  </div>
                  <div className="bg-green-50 p-3">
                    <p className="text-xs font-bold text-green-600 mb-1">✓ Good</p>
                    <code className="text-xs text-green-800 font-mono">alt=&quot;{ex.good}&quot;</code>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
