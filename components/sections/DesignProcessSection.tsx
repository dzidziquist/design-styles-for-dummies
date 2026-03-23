'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    name: 'EMPATHIZE',
    icon: '👤',
    color: '#F59E0B',
    description: 'Research users deeply. Understand their problems, goals, and context — not what you assume.',
    methods: ['User interviews', 'Surveys', 'Shadowing/observation', 'Contextual inquiry', 'Analytics review'],
    deliverable: null,
  },
  {
    number: '02',
    name: 'DEFINE',
    icon: '🎯',
    color: '#EF4444',
    description: 'Frame the exact problem. Synthesize research into a sharp, human-centered problem statement.',
    methods: ['Affinity mapping', 'User journey maps', 'HMW questions'],
    deliverable: 'Problem statement + User personas',
  },
  {
    number: '03',
    name: 'IDEATE',
    icon: '💡',
    color: '#8B5CF6',
    description: 'Generate solutions wildly. Quantity over quality — bad ideas spark good ones.',
    methods: ['Crazy 8s', 'Sketching', 'Brainstorming', 'Mind mapping', 'SCAMPER'],
    deliverable: null,
  },
  {
    number: '04',
    name: 'PROTOTYPE',
    icon: '🔧',
    color: '#3B82F6',
    description: 'Build just enough to test. Low-fidelity first. Paper beats Figma in early exploration.',
    methods: [],
    deliverable: 'Figma mockup / paper prototype / HTML',
  },
  {
    number: '05',
    name: 'TEST',
    icon: '🧪',
    color: '#10B981',
    description: 'Validate with real users. Watch — don\'t guide. Their confusion is your data.',
    methods: ['Usability testing', 'A/B tests', 'Tree testing', 'Card sorting'],
    deliverable: null,
  },
  {
    number: '06',
    name: 'ITERATE',
    icon: '🔄',
    color: '#F59E0B',
    description: 'Refine relentlessly based on feedback. Good design is never done — it just ships.',
    methods: [],
    deliverable: 'Refined designs. Repeat cycle.',
  },
];

export function DesignProcessSection() {
  return (
    <div className="min-h-screen bg-[#FFFBEB] text-[#1a1a1a] py-16 px-6 md:px-12">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-20 text-center"
      >
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#F59E0B] mb-4">Section 11</p>
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight leading-none mb-6 text-[#1a1a1a]">
          GOOD DESIGN ISN&apos;T LUCK.<br />
          <span className="text-[#F59E0B]">IT&apos;S A REPEATABLE SYSTEM.</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-xl mx-auto">
          The Double Diamond. Design Thinking. Whatever you call it — this is the loop top teams follow.
        </p>
      </motion.div>

      {/* Timeline — horizontal on large, vertical on small */}
      <div className="max-w-6xl mx-auto mb-16">
        {/* Horizontal connecting line (large screens) */}
        <div className="hidden lg:block relative mb-2">
          <div className="absolute top-8 left-[5%] right-[5%] h-1 bg-amber-200" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="bg-white border-2 p-6 relative"
              style={{ borderColor: step.color }}
            >
              {/* Step number + icon */}
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-14 h-14 flex items-center justify-center text-3xl font-black text-white"
                  style={{ background: step.color }}
                >
                  <span>{step.icon}</span>
                </div>
                <span className="text-4xl font-black" style={{ color: `${step.color}40` }}>{step.number}</span>
              </div>

              <h3 className="text-xl font-black uppercase tracking-wide mb-2" style={{ color: step.color }}>
                {step.name}
              </h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">{step.description}</p>

              {step.methods.length > 0 && (
                <div className="mb-3">
                  <p className="text-xs font-bold uppercase text-gray-400 mb-1">Methods</p>
                  <div className="flex flex-wrap gap-1">
                    {step.methods.map((m) => (
                      <span key={m} className="text-xs px-2 py-0.5 bg-amber-50 text-amber-800 border border-amber-200">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {step.deliverable && (
                <div className="mt-auto pt-3 border-t border-gray-100">
                  <p className="text-xs font-bold uppercase text-gray-400 mb-1">Deliverable</p>
                  <p className="text-xs text-gray-700 font-medium">{step.deliverable}</p>
                </div>
              )}

              {/* Arrow connector (vertical) */}
              {i < steps.length - 1 && (
                <div className="lg:hidden flex justify-center mt-4">
                  <span className="text-2xl" style={{ color: step.color }}>↓</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Important note */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="max-w-3xl mx-auto p-8 bg-amber-100 border-4 border-[#F59E0B] text-center"
      >
        <p className="text-xl font-black text-[#1a1a1a] mb-2">
          This is not a waterfall.
        </p>
        <p className="text-base text-gray-700">
          You jump between steps constantly. Prototype → discover a problem → back to Empathize.
          Test → find confusion → back to Ideate. Good design is a loop, not a line.
        </p>
      </motion.div>
    </div>
  );
}
