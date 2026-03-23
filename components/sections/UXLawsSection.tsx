'use client';

import { motion } from 'framer-motion';

const laws = [
  {
    name: "Hick's Law",
    definition: 'More choices = more time to decide.',
    insight: 'Decision time ∝ log₂(N choices)',
    example: 'Apple offers 3 iPhone models, not 30. Fewer options = faster buying decision.',
    icon: '🔢',
  },
  {
    name: "Fitts's Law",
    definition: 'Bigger + closer = easier to click.',
    insight: 'Time = a + b × log₂(2D/W)',
    example: 'macOS dock targets expand on hover, making them easier to hit at any cursor speed.',
    icon: '🎯',
  },
  {
    name: "Miller's Law",
    definition: '7 ± 2 items in working memory.',
    insight: 'Chunk information into groups of 5–9',
    example: 'Phone numbers chunked as 555-867-5309 instead of 5558675309 — much easier to remember.',
    icon: '🧠',
  },
  {
    name: "Jakob's Law",
    definition: 'Users expect your site to work like every other site.',
    insight: 'Mental models transfer between products',
    example: 'Cart icon top-right, logo top-left, search bar in the header — break this and users are confused.',
    icon: '🗺️',
  },
  {
    name: 'Gestalt Laws',
    definition: 'The whole is greater than its parts.',
    insight: 'Proximity + similarity + closure = meaning',
    example: 'The FedEx arrow hidden in negative space. Your brain fills in what isn\'t there.',
    icon: '👁️',
  },
  {
    name: 'Doherty Threshold',
    definition: 'Response in < 400ms feels instant.',
    insight: '< 400ms = flow state. > 400ms = friction',
    example: 'Skeleton loaders, optimistic UI updates, and progress indicators keep users in flow.',
    icon: '⚡',
  },
  {
    name: 'Law of Proximity',
    definition: 'Close things seem related.',
    insight: 'Spatial grouping = logical grouping',
    example: 'Form labels positioned directly above their inputs are clearly paired. Far away = ambiguous.',
    icon: '📍',
  },
  {
    name: 'Peak-End Rule',
    definition: 'We judge experiences by their peak + end.',
    insight: 'Make the best moment + exit memorable',
    example: "Slack's friendly error messages and Mailchimp's high-five on send — they define how you feel about the product.",
    icon: '🎭',
  },
];

export function UXLawsSection() {
  return (
    <div className="min-h-screen bg-[#0A1A15] text-[#E0FFF5] py-16 px-6 md:px-12">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#00C896] mb-4">Section 07</p>
        <h1 className="text-3xl sm:text-4xl md:text-7xl font-black tracking-tight leading-none mb-6">
          PSYCHOLOGY<br />
          <span className="text-[#00C896]">DISGUISED AS</span><br />
          DESIGN RULES
        </h1>
        <p className="text-lg text-[#E0FFF5]/60 max-w-xl mx-auto">
          Every UX law is a hack on human cognition. Learn them to design with them — or around them.
        </p>
      </motion.div>

      {/* Laws grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
        {laws.map((law, i) => (
          <motion.div
            key={law.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            whileHover={{ y: -4 }}
            className="bg-[#0f2820] border border-[#00C896]/30 p-6"
          >
            <div className="flex items-start gap-4 mb-3">
              <span className="text-3xl">{law.icon}</span>
              <div className="flex-1">
                <h3 className="text-xl font-black text-[#E0FFF5] mb-1">{law.name}</h3>
                <p className="text-sm text-[#00C896] font-semibold">{law.definition}</p>
              </div>
            </div>
            <div className="mb-3 px-3 py-2 bg-[#00C896]/10 border-l-2 border-[#00C896]">
              <p className="text-xs font-mono text-[#00C896]">{law.insight}</p>
            </div>
            <p className="text-xs text-[#E0FFF5]/60 leading-relaxed">{law.example}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-16 max-w-2xl mx-auto text-center p-8 border border-[#00C896]/20 bg-[#0f2820]"
      >
        <p className="text-sm text-[#E0FFF5]/60">
          These laws aren&apos;t just theory — they&apos;re the reason your finger knows where the Back button is,
          why you stop reading at 7 items, and why loading feels faster with a skeleton screen.
        </p>
      </motion.div>
    </div>
  );
}
