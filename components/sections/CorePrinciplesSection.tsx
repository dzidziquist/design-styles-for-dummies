'use client';

import { motion } from 'framer-motion';

const principles = [
  {
    number: '01',
    name: 'Balance',
    icon: '⚖️',
    explanation: 'Visual weight distributed evenly — symmetrical for calm, asymmetrical for dynamic tension.',
  },
  {
    number: '02',
    name: 'Contrast',
    icon: '◑',
    explanation: 'Differences in size, color, or type that create emphasis and guide the eye to what matters.',
  },
  {
    number: '03',
    name: 'Alignment',
    icon: '▤',
    explanation: 'Every element should have a visual connection. Nothing is placed arbitrarily.',
  },
  {
    number: '04',
    name: 'Repetition',
    icon: '⋯',
    explanation: 'Consistent patterns — fonts, colors, shapes — create visual unity and brand recognition.',
  },
  {
    number: '05',
    name: 'Proximity',
    icon: '⬡',
    explanation: 'Related elements live close together. Unrelated elements are separated. Grouping = meaning.',
  },
  {
    number: '06',
    name: 'Hierarchy',
    icon: '△',
    explanation: 'Guide the eye through importance. Big, bold, high-contrast things get seen first.',
  },
  {
    number: '07',
    name: 'White Space',
    icon: '□',
    explanation: 'Breathing room focuses attention. Empty space is not wasted — it amplifies what remains.',
  },
];

export function CorePrinciplesSection() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-[#1a1a1a] py-16 px-6 md:px-12">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#FF3B30] mb-4">Section 01</p>
        <h1 className="text-4xl sm:text-6xl md:text-9xl font-black tracking-tight text-[#1a1a1a] leading-none mb-6">
          THE 7<br />COMMANDMENTS
        </h1>
        <p className="text-lg md:text-xl text-gray-500 max-w-xl mx-auto">
          Master these seven principles and you can design anything. Break them intentionally and you become a master.
        </p>
      </motion.div>

      {/* Principles grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {principles.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(0,0,0,0.12)' }}
            className="bg-white p-6 cursor-default"
            style={{ border: '3px solid #1a1a1a' }}
          >
            <div className="flex items-start justify-between mb-4">
              <span className="text-4xl font-black text-[#FF3B30] leading-none">{p.number}</span>
              <span className="text-2xl">{p.icon}</span>
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight text-[#1a1a1a] mb-2">{p.name}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{p.explanation}</p>
          </motion.div>
        ))}

        {/* Final decorative card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.4 }}
          className="bg-[#FF3B30] p-6 flex flex-col justify-end"
          style={{ border: '3px solid #1a1a1a' }}
        >
          <p className="text-white font-black text-2xl leading-tight">
            "Break these rules only after you master them."
          </p>
        </motion.div>
      </div>

      {/* Footer note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="text-center text-xs text-gray-400 mt-16 tracking-widest uppercase"
      >
        These aren&apos;t suggestions — they&apos;re the foundation
      </motion.p>
    </div>
  );
}
